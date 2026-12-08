# Gegen das Grundgesetz

Statische Seite für `gegendasgrundgesetz.falco-weichselbaum.de`. Fasst das Rechtsgutachten der Gesellschaft für Freiheitsrechte (afd-gutachten.de) in zwölf konkreten Fällen zusammen.
Versionsstand: `VERSION` und `CHANGELOG.md`. Änderungen kommen per Git, auf dem Server reicht `git pull`.

## Aufbau

    site/
      index.html          die Seite (alle Inhalte stehen hier)
      impressum.html      Platzhalter – vor Veröffentlichung ausfüllen
      datenschutz.html    Entwurf – vor Veröffentlichung prüfen und ausfüllen
      favicon.svg
      assets/site.css     Gestaltung
      assets/seite.js     Filter, Navigation, Teilen
      assets/fonts/       GrueneType Neue (Bündnis 90/Die Grünen), PT Sans (SIL OFL)
    deploy/nginx.conf     Webserver mit Sicherheits-Headern und Passwortschutz
    deploy/40-zugang.sh   legt beim Start die Zugangsdaten aus der .env an
    Dockerfile, docker-compose.yml

## Ausliefern

    cd /srv/gruene
    git clone https://github.com/Fenryl179/gegendasgrundgesetz.git
    cd gegendasgrundgesetz
    cp .env.example .env      # einmalig, dann Passwort in .env eintragen
    docker-compose up -d --build

Update:

    cd /srv/gruene/gegendasgrundgesetz && git pull && docker-compose up -d --build

Im Cloudflare-Tunnel den Hostnamen `gegendasgrundgesetz.falco-weichselbaum.de` auf Traefik zeigen lassen.

## Vor dem Öffentlich-Schalten

1. Alle Zitate in `site/index.html` noch einmal mit dem Gutachten abgleichen (Links stehen bei jedem Fall).
2. `site/impressum.html` und `site/datenschutz.html` ausfüllen (alles in eckigen Klammern).
3. In allen drei HTML-Dateien die Zeile `<meta name="robots" content="noindex">` entfernen, in `deploy/nginx.conf` die Zeilen `auth_basic …` und den Header `X-Robots-Tag` entfernen.
4. `docker-compose up -d --build`

## Abschnitt „Aktuell“ pflegen

Die Zeitleiste steht in `site/index.html` unter `<section id="aktuell">`. Datum in `<p class="stand">` mitändern.
