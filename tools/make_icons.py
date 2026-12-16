"""生成 App 图标（不依赖 PIL）。用法：python tools/make_icons.py"""
import math
import os
import struct
import zlib

BG = (59, 125, 246)      # #3B7DF6
FG = (255, 255, 255)
SOFT = (219, 234, 254)   # 浅蓝，用于中心节点
SS = 3                   # 超采样倍数

NODES = [(0.50, 0.30), (0.29, 0.68), (0.71, 0.68)]
NODE_R = 0.085
LINE_W = 0.032


def rounded_rect(x, y, r):
    """点 (x,y) 是否在圆角正方形内，坐标 0..1"""
    if x < r and y < r:
        return math.hypot(x - r, y - r) <= r
    if x > 1 - r and y < r:
        return math.hypot(x - (1 - r), y - r) <= r
    if x < r and y > 1 - r:
        return math.hypot(x - r, y - (1 - r)) <= r
    if x > 1 - r and y > 1 - r:
        return math.hypot(x - (1 - r), y - (1 - r)) <= r
    return True


def seg_dist(px, py, ax, ay, bx, by):
    vx, vy = bx - ax, by - ay
    wx, wy = px - ax, py - ay
    L = vx * vx + vy * vy
    t = 0 if L == 0 else max(0.0, min(1.0, (wx * vx + wy * vy) / L))
    dx, dy = px - (ax + t * vx), py - (ay + t * vy)
    return math.hypot(dx, dy)


def sample(x, y, maskable):
    """返回 (r,g,b,a)，坐标 0..1"""
    if not maskable and not rounded_rect(x, y, 0.22):
        return (0, 0, 0, 0)
    # 连线
    for i in range(3):
        a, b = NODES[i], NODES[(i + 1) % 3]
        if seg_dist(x, y, a[0], a[1], b[0], b[1]) <= LINE_W / 2:
            return FG + (255,)
    # 节点
    for i, (nx, ny) in enumerate(NODES):
        d = math.hypot(x - nx, y - ny)
        if d <= NODE_R:
            return (SOFT if i == 0 else FG) + (255,)
        if d <= NODE_R * 1.45 and i == 0:
            pass
    return BG + (255,)


def render(size, maskable=False):
    n = size * SS
    rows = []
    for py in range(size):
        row = bytearray()
        for px in range(size):
            acc = [0.0, 0.0, 0.0, 0.0]
            for sy in range(SS):
                for sx in range(SS):
                    x = (px * SS + sx + 0.5) / n
                    y = (py * SS + sy + 0.5) / n
                    r, g, b, a = sample(x, y, maskable)
                    acc[0] += r * a
                    acc[1] += g * a
                    acc[2] += b * a
                    acc[3] += a
            cnt = SS * SS
            a = acc[3] / cnt
            if a == 0:
                row += bytes((0, 0, 0, 0))
            else:
                row += bytes(
                    (
                        int(acc[0] / acc[3] + 0.5),
                        int(acc[1] / acc[3] + 0.5),
                        int(acc[2] / acc[3] + 0.5),
                        int(a + 0.5),
                    )
                )
        rows.append(bytes(row))
    return rows


def write_png(path, size, rows):
    raw = b"".join(b"\x00" + r for r in rows)

    def chunk(tag, data):
        c = struct.pack(">I", len(data)) + tag + data
        return c + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(raw, 9))
    png += chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)


def main():
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "icons")
    os.makedirs(out, exist_ok=True)
    for name, size, mask in [
        ("icon-180.png", 180, False),
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("icon-maskable-512.png", 512, True),
    ]:
        rows = render(size, mask)
        write_png(os.path.join(out, name), size, rows)
        print("wrote", name, size)


if __name__ == "__main__":
    main()
