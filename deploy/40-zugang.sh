#!/bin/sh
# Legt beim Start des Containers die Zugangsdaten für den Passwortschutz an.
# Werte kommen aus der .env: ZUGANG_BENUTZER und ZUGANG_PASSWORT.
set -eu
DATEI=/etc/nginx/zugang.htpasswd
BENUTZER="${ZUGANG_BENUTZER:-gg}"
if [ -z "${ZUGANG_PASSWORT:-}" ] || [ "${ZUGANG_PASSWORT}" = "bitte-ein-langes-passwort-setzen" ] || [ "${#ZUGANG_PASSWORT}" -lt 10 ]; then
    echo "WARNUNG: ZUGANG_PASSWORT fehlt oder ist kürzer als 10 Zeichen – die Seite bleibt für alle gesperrt." >&2
    ZUGANG_PASSWORT="$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')"
fi
printf '%s:%s\n' "$BENUTZER" "$(printf '%s' "$ZUGANG_PASSWORT" | openssl passwd -apr1 -stdin)" > "$DATEI"
if chown root:nginx "$DATEI" 2>/dev/null; then chmod 640 "$DATEI"; else chmod 644 "$DATEI"; fi
echo "Passwortschutz aktiv für Benutzer: $BENUTZER"
