import ast
from pathlib import Path

SRC_ROOT = Path(__file__).resolve().parents[1] / "src"

FORBIDDEN_BY_LAYER = {
    "domain": {"fastapi", "sqlalchemy", "src.usecases", "src.interface", "src.infrastructure"},
    "usecases": {"fastapi", "sqlalchemy", "src.interface", "src.infrastructure"},
}


def _extract_imports(file_path: Path) -> set[str]:
    tree = ast.parse(file_path.read_text(encoding="utf-8"))
    imports: set[str] = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            imports.update(alias.name for alias in node.names)
        elif isinstance(node, ast.ImportFrom) and node.module:
            imports.add(node.module)
    return imports


def test_clean_architecture_dependency_rules() -> None:
    """Verify inner layers (domain, usecases) never import frameworks or outer layers."""
    violations: list[str] = []
    for layer, forbidden in FORBIDDEN_BY_LAYER.items():
        for py_file in (SRC_ROOT / layer).rglob("*.py"):
            for mod in _extract_imports(py_file):
                if any(mod == bad or mod.startswith(f"{bad}.") for bad in forbidden):
                    violations.append(f"{py_file.relative_to(SRC_ROOT)} -> {mod}")
    assert not violations, "Dependency rule violations:\n" + "\n".join(violations)
