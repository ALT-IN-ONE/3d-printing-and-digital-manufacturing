# API module boundaries

The thirteen business modules listed in the architecture have one directory each. Add their Nest modules, controllers and use cases when their planned phases begin. A module may call another only through its public interface. Do not place business rules in shared packages.
