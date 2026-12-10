import sys
from pathlib import Path

import pytest


@pytest.mark.integration
def test_basic_operations():
    assert 2 + 2 == 4


@pytest.mark.integration
def test_python_version():
    assert sys.version_info[:2] == (3, 12)


@pytest.mark.integration
def test_virtual_environment():
    assert sys.prefix != sys.base_prefix


@pytest.mark.integration
def test_project_structure():
    project_root = Path(__file__).resolve().parents[2]

    assert (project_root / "services").is_dir()
    assert (project_root / "data").is_dir()
    assert (project_root / "compose.yaml").is_file()
