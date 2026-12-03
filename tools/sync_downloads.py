# Обновить установщики на сайте после выпуска плагина.
# Берёт самые свежие Setup-*.exe и Mac-*.zip из папки dist плагина, кладёт их в downloads/<плагин>/
# (старые версии убирает) и вписывает в страницы версию, размеры, ссылки и отпечатки SHA-256.
# Запуск: python tools/sync_downloads.py            — все плагины
#         python tools/sync_downloads.py galka      — только один
import hashlib
import os
import re
import shutil
import sys

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLUGINS = {
    "soroka": {"name": "Soroka", "dist": r"D:\My plugins\Bin sorter\dist"},
    "galka": {"name": "Galka", "dist": r"D:\My plugins\Galka\dist"},
}
PAGES = ["index.html", "soroka/index.html", "galka/index.html"]


def vkey(v):
    return tuple(int(x) for x in v.split("."))


def newest(dist, pattern):
    best = None
    for f in os.listdir(dist):
        m = re.fullmatch(pattern, f)
        if m and (best is None or vkey(m.group(1)) > vkey(best[1])):
            best = (f, m.group(1))
    if not best:
        sys.exit("не нашёл %s в %s" % (pattern, dist))
    return best


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def sync(pid):
    p = PLUGINS[pid]
    n = re.escape(p["name"])
    exe, v1 = newest(p["dist"], n + r"-Setup-(\d+(?:\.\d+)*)\.exe")
    zip_, v2 = newest(p["dist"], n + r"-Mac-(\d+(?:\.\d+)*)\.zip")
    if v1 != v2:
        sys.exit("%s: версии .exe (%s) и .zip (%s) не совпадают" % (p["name"], v1, v2))
    out = os.path.join(SITE, "downloads", pid)
    os.makedirs(out, exist_ok=True)
    for f in os.listdir(out):
        if f not in (exe, zip_):
            os.remove(os.path.join(out, f))
    info = {"version": v1}
    for kind, f in (("win", exe), ("mac", zip_)):
        dst = os.path.join(out, f)
        shutil.copy2(os.path.join(p["dist"], f), dst)
        info[kind + "-size"] = os.path.getsize(dst)
        info[kind + "-sha"] = sha256(dst)

    for page in PAGES:
        path = os.path.join(SITE, page)
        with open(path, encoding="utf-8") as fh:
            html = fh.read()
        # ссылки на файлы: меняем только имя файла, путь (downloads/ или ../downloads/) остаётся
        html = re.sub(n + r"-Setup-\d+(?:\.\d+)*\.exe", exe, html)
        html = re.sub(n + r"-Mac-\d+(?:\.\d+)*\.zip", zip_, html)
        # версия и отпечатки — текст внутри элементов с data-rel
        for field in ("version", "win-sha", "mac-sha"):
            html = re.sub(r'(data-rel="%s\.%s"[^>]*>)[^<]*(<)' % (pid, field), r"\g<1>%s\g<2>" % info[field], html)
        # размеры — байты в data-bytes и русский текст по умолчанию (на других языках пересчитает site.js)
        for field in ("win-size", "mac-size"):
            b = info[field]
            html = re.sub(r'(data-rel="%s\.%s" data-bytes=")\d+("[^>]*>)[^<]*(<)' % (pid, field),
                          r"\g<1>%d\g<2>%d КБ\g<3>" % (b, max(1, round(b / 1024))), html)
        with open(path, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(html)
    print("%s %s: %s (%d байт), %s (%d байт)" % (p["name"], v1, exe, info["win-size"], zip_, info["mac-size"]))


for pid in (sys.argv[1:] or list(PLUGINS)):
    if pid not in PLUGINS:
        sys.exit("неизвестный плагин: %s (есть: %s)" % (pid, ", ".join(PLUGINS)))
    sync(pid)
