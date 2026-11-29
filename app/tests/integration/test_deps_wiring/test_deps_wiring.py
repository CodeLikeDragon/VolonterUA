import inspect
import pytest

from app.core import deps


FACTORIES = [
    fn for name, fn in inspect.getmembers(deps, inspect.isfunction)
    if name.startswith("get_")
    and name.endswith("_service")
    and fn.__module__ == deps.__name__
]


@pytest.mark.asyncio
@pytest.mark.parametrize("factory", FACTORIES, ids=lambda f: f.__name__)
async def test_service_factory_builds(session, factory):
    args = (session,) if "session" in inspect.signature(factory).parameters else ()
    result = factory(*args)
    if inspect.isawaitable(result):
        result = await result
    assert result is not None


def test_app_boots_and_openapi_builds():
    from app.main import app

    assert app.openapi()["paths"]
