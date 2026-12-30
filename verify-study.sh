#!/bin/sh
set -eu
exec "${VSC:-./node_modules/.bin/vsc}"
