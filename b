#!/bin/sh
exec docker run --rm --network host -e HOME=/h -v "${BLOOD_TOY_HOME:-$HOME/.cache/blood-toy}:/h" -v "$PWD:/w" -w /w blood-toy "$@"
