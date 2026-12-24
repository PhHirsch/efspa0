"""Haus-Katalog: frei kombinierbare Teile. Felder: id, slot, name, price, lvl, months, unit, stars (Sterne-Bedingung), kind, color."""
import json
H = []
def add(id, slot, name, price=0, **kw): H.append(dict(id=id, slot=slot, name=name, price=price, **kw))

# Untergrund
add("g-grass", "ground", "Green grass", kind="grass", color="#79b955")
add("g-meadow", "ground", "Flower meadow", 80, kind="meadow", color="#86c25e")
add("g-weser", "ground", "Weser riverside", 150, kind="weser", color="#73b052")
add("g-beach", "ground", "Beach", 200, kind="beach", color="#ecd79a")
add("g-snow", "ground", "Snow", 120, kind="snow", color="#f4f8fc", months=[12, 1, 2])
add("g-autumn", "ground", "Autumn leaves", 100, kind="autumn", color="#b8913f", months=[10, 11])
add("g-garden", "ground", "Garden with paths", 120, kind="garden", color="#7fbf58", es="Jardín con caminos")
add("g-desert", "ground", "Desert", 180, kind="desert", color="#e2bd78")
add("g-moon", "ground", "Moon surface 🌙", 700, lvl=5, kind="moon", color="#b9bcc6")
add("g-candy", "ground", "Candy land 🍭", 800, lvl=6, kind="candy", color="#f7a8cf")
add("g-lava", "ground", "Lava island 🌋", 1200, lvl=8, stars=40, kind="lava", color="#3a2a2a")

# Wände (Material) – Farbe kommt aus „wcolor“
add("w-plaster", "wall", "Plaster", kind="plaster")
add("w-wood", "wall", "Wooden boards", 80, kind="wood")
add("w-brick", "wall", "Bricks", 120, kind="brick")
add("w-timber", "wall", "Half-timbered (like in Höxter)", 200, kind="timber")
add("w-log", "wall", "Log cabin", 220, kind="log")
add("w-stone", "wall", "Stone", 250, kind="stone")
add("w-glass", "wall", "Glass (modern)", 400, lvl=4, kind="glass")
add("w-rainbow", "wall", "Rainbow stripes 🌈", 600, lvl=5, kind="rainbow")
add("w-gold", "wall", "Gold 👑", 1500, lvl=9, stars=50, kind="gold")

# Wandfarben
for i, (k, n, c, p) in enumerate([("cream", "Cream", "#efe3c8", 0), ("white", "White", "#f4f4f2", 30), ("sky", "Sky blue", "#a9cdea", 40),
                                   ("mint", "Mint", "#b5e0c4", 40), ("rose", "Rose", "#f2b8c6", 40), ("sun", "Sunny yellow", "#f5d36b", 40),
                                   ("peach", "Peach", "#f4b98e", 40), ("lilac", "Lilac", "#c7b4e6", 50), ("grey", "Stone grey", "#a9adb3", 40),
                                   ("red", "Barn red", "#b5453a", 60), ("navy", "Navy", "#3b4f7a", 60), ("black", "Black", "#34363b", 80), ("neon", "Neon green ⚡", "#7cff4f", 300)]):
    add(f"wc-{k}", "wcolor", n, p, color=c)

# Dächer
add("r-gable", "roof", "Gable roof", kind="gable")
add("r-hip", "roof", "Hip roof", 100, kind="hip")
add("r-flat", "roof", "Flat roof", 100, kind="flat")
add("r-green", "roof", "Green roof (garden on top)", 250, kind="green")
add("r-thatch", "roof", "Thatched roof", 250, kind="thatch")
add("r-pagoda", "roof", "Pagoda roof", 400, lvl=4, kind="pagoda")

# Dachfarben
for k, n, c, p in [("red", "Tile red", "#b8442f", 0), ("brown", "Brown", "#7a4a2c", 30), ("slate", "Slate", "#4a5260", 40), ("green", "Green", "#3f7a45", 50),
                   ("blue", "Blue", "#2f5d9a", 50), ("black", "Black", "#2a2a2e", 50), ("purple", "Purple", "#6a3fa0", 80), ("pink", "Pink", "#e0679a", 100), ("gold", "Gold ✨", "#e2b23a", 600)]:
    add(f"rc-{k}", "rcolor", n, p, color=c)

# Fenster
add("win-classic", "window", "Classic windows", kind="classic")
add("win-shutter", "window", "Windows with shutters", 80, kind="shutter")
add("win-round", "window", "Round windows", 100, kind="round")
add("win-arch", "window", "Arched windows", 120, kind="arch")
add("win-wide", "window", "Panorama windows", 150, kind="wide")
add("win-stained", "window", "Stained glass", 300, lvl=3, kind="stained")
add("win-heart", "window", "Heart windows 💖", 400, lvl=4, kind="heart")

# Türen
add("d-wood", "door", "Wooden door", kind="door", color="#6b4226")
add("d-red", "door", "Red door", 50, kind="door", color="#c0392b")
add("d-blue", "door", "Blue door", 50, kind="door", color="#2f5d9a")
add("d-arch", "door", "Arched door", 120, kind="arch", color="#5a3a1a")
add("d-glass", "door", "Glass door", 150, kind="glass", color="#3a3f48")
add("d-castle", "door", "Castle gate", 350, lvl=4, kind="castle", color="#4a3220")
add("d-space", "door", "Spaceship hatch 🚀", 600, lvl=6, kind="space", color="#9aa4b4")

# Dach-Extras
add("rx-none", "roofx", "Nothing")
add("rx-chimney", "roofx", "Chimney with smoke", 80, kind="chimney")
add("rx-solar", "roofx", "Solar panels", 150, kind="solar")
add("rx-dish", "roofx", "Satellite dish", 120, kind="dish")
add("rx-flag", "roofx", "Flag", 100, kind="flag")
add("rx-rooster", "roofx", "Weather rooster", 120, kind="rooster")
add("rx-turbine", "roofx", "Wind turbine", 250, kind="turbine")
add("rx-lights", "roofx", "Christmas lights 🎄", 150, kind="lights", months=[12, 1])
add("rx-telescope", "roofx", "Telescope", 400, lvl=5, kind="telescope")
add("rx-heli", "roofx", "Helicopter pad 🚁", 900, lvl=7, stars=35, kind="heli")

# Zaun
add("f-none", "fence", "No fence")
add("f-picket", "fence", "White picket fence", 80, kind="picket", color="#f4f4f2")
add("f-wood", "fence", "Wooden fence", 80, kind="picket", color="#8a5a32")
add("f-hedge", "fence", "Hedge", 120, kind="hedge", color="#3f8a3a")
add("f-stone", "fence", "Stone wall", 180, kind="stone", color="#a9a49a")
add("f-lights", "fence", "Fairy lights ✨", 200, kind="lights", color="#7a5a32", months=[11, 12, 1])

# Garten (gleiche Liste für alle Garten-Plätze)
add("y-none", "yard", "Empty")
add("y-tree", "yard", "Oak tree", 60, kind="tree")
add("y-pine", "yard", "Pine tree", 60, kind="pine")
add("y-apple", "yard", "Apple tree", 90, kind="apple")
add("y-flowers", "yard", "Flower bed", 70, kind="flowers")
add("y-veg", "yard", "Vegetable patch", 90, kind="veg")
add("y-bench", "yard", "Garden bench", 80, kind="bench")
add("y-bbq", "yard", "Barbecue", 120, kind="bbq")
add("y-doghouse", "yard", "Doghouse", 150, kind="doghouse")
add("y-gnomes", "yard", "Garden gnomes", 150, kind="gnomes")
add("y-trampoline", "yard", "Trampoline", 200, kind="trampoline")
add("y-swing", "yard", "Swing set", 200, kind="swing")
add("y-pond", "yard", "Pond with ducks", 220, kind="pond")
add("y-car", "yard", "Family car", 300, kind="car")
add("y-pool", "yard", "Swimming pool", 400, stars=15, kind="pool")
add("y-boat", "yard", "Weser boat", 350, kind="boat")
add("y-corvey", "yard", "Mini Corvey (Höxter)", 500, stars=20, kind="corvey")
add("y-fountain", "yard", "Fountain", 450, lvl=4, kind="fountain")
add("y-xmas", "yard", "Christmas tree 🎄", 150, kind="xmas", months=[12, 1])
add("y-snowman", "yard", "Snowman ⛄", 100, kind="snowman", months=[12, 1, 2])
add("y-pumpkins", "yard", "Pumpkins 🎃", 100, kind="pumpkins", months=[10, 11])
add("y-eggs", "yard", "Easter eggs 🐣", 100, kind="eggs", months=[3, 4])
add("y-scarecrow", "yard", "Scarecrow", 120, kind="scarecrow", es="Espantapájaros")
add("y-dino", "yard", "Dinosaur statue 🦖", 700, lvl=6, kind="dino")
add("y-ufo", "yard", "Landed UFO 🛸", 1000, lvl=7, kind="ufo")
add("y-rocket", "yard", "Rocket 🚀", 1500, lvl=9, stars=50, kind="rocket")
# Unit-Teile ¡Vamos! ¡Adelante! (erscheinen erst, wenn die Unit freigeschaltet ist)
add("y-oso", "yard", "El Oso y el Madroño (Madrid)", 450, unit=1, kind="oso", es="El Oso y el Madroño (Madrid)")
add("y-sombrilla", "yard", "Sombrilla de playa", 300, unit=1, kind="sombrilla", es="Sombrilla de playa")
add("y-bici", "yard", "Bicicleta", 250, unit=2, kind="bici", es="Bicicleta")
add("y-helados", "yard", "Puesto de helados", 300, unit=2, kind="helados", es="Puesto de helados")
add("y-metro", "yard", "Boca de metro", 350, unit=3, kind="metro", es="Boca de metro")
add("y-churros", "yard", "Churrería", 400, unit=3, kind="churros", es="Churrería")
add("y-arbolnav", "yard", "Árbol de Navidad gigante", 100, kind="arbolnav", adv=24, es="Árbol de Navidad gigante")
add("y-porteria", "yard", "Portería de fútbol", 300, unit=4, kind="porteria", es="Portería de fútbol")
add("y-skate", "yard", "Rampa de skate", 400, unit=4, kind="skate", es="Rampa de skate")
add("y-pupitre", "yard", "Pupitre con libros", 250, unit=5, kind="pupitre", es="Pupitre con libros")
add("y-pinata", "yard", "Piñata", 350, unit=6, kind="pinata", es="Piñata")
add("y-paella", "yard", "Paellera", 400, unit=6, kind="paella", es="Paellera")
add("y-piramide", "yard", "Pirámide maya", 500, unit=7, kind="piramide", es="Pirámide maya")
add("y-cactus", "yard", "Cactus", 250, unit=7, kind="cactus", es="Cactus")
add("y-perchero", "yard", "Perchero", 300, unit=8, kind="perchero", es="Perchero")

HSLOTS = ["ground", "wall", "wcolor", "roof", "rcolor", "window", "door", "roofx", "roofx2", "fence", "yard1", "yard2", "yard3", "yard4", "yard5", "yard6"]
HDEFAULT = {"ground": "g-grass", "wall": "w-plaster", "wcolor": "wc-cream", "roof": "r-gable", "rcolor": "rc-red", "window": "win-classic",
            "door": "d-wood", "roofx": "rx-none", "roofx2": "rx-none", "fence": "f-none", "yard1": "y-none", "yard2": "y-none", "yard3": "y-none", "yard4": "y-none", "yard5": "y-none", "yard6": "y-none"}
STAGES = [0, 5, 12, 20, 30, 45, 65]          # Sterne für Zelt, Hütte, Häuschen, Haus, großes Haus, Villa, Anwesen
YARD_STAGE = {"yard1": 1, "yard2": 2, "yard3": 4, "yard4": 5, "yard5": 3, "yard6": 6}

ES = {'Green grass': 'Césped verde', 'Flower meadow': 'Prado de flores', 'Weser riverside': 'Orilla del Weser', 'Beach': 'Playa', 'Snow': 'Nieve', 'Autumn leaves': 'Hojas de otoño', 'Desert': 'Desierto', 'Moon surface 🌙': 'Superficie lunar 🌙', 'Candy land 🍭': 'País de caramelos 🍭', 'Lava island 🌋': 'Isla de lava 🌋', 'Plaster': 'Revoque', 'Wooden boards': 'Tablas de madera', 'Bricks': 'Ladrillos', 'Half-timbered (like in Höxter)': 'Entramado (como en Höxter)', 'Log cabin': 'Troncos', 'Stone': 'Piedra', 'Glass (modern)': 'Cristal (moderno)', 'Rainbow stripes 🌈': 'Arcoíris 🌈', 'Gold 👑': 'Oro 👑', 'Cream': 'Crema', 'White': 'Blanco', 'Sky blue': 'Azul cielo', 'Mint': 'Menta', 'Rose': 'Rosa', 'Sunny yellow': 'Amarillo sol', 'Peach': 'Melocotón', 'Lilac': 'Lila', 'Stone grey': 'Gris piedra', 'Barn red': 'Rojo granero', 'Navy': 'Azul marino', 'Black': 'Negro', 'Neon green ⚡': 'Verde neón ⚡', 'Gable roof': 'Tejado a dos aguas', 'Hip roof': 'Tejado a cuatro aguas', 'Flat roof': 'Tejado plano', 'Green roof (garden on top)': 'Tejado verde (con jardín)', 'Thatched roof': 'Tejado de paja', 'Pagoda roof': 'Tejado de pagoda', 'Tile red': 'Rojo teja', 'Brown': 'Marrón', 'Slate': 'Pizarra', 'Green': 'Verde', 'Blue': 'Azul', 'Purple': 'Morado', 'Pink': 'Rosa chicle', 'Gold ✨': 'Oro ✨', 'Classic windows': 'Ventanas clásicas', 'Windows with shutters': 'Ventanas con contraventanas', 'Round windows': 'Ventanas redondas', 'Arched windows': 'Ventanas en arco', 'Panorama windows': 'Ventanas panorámicas', 'Stained glass': 'Vidrieras', 'Heart windows 💖': 'Ventanas de corazón 💖', 'Wooden door': 'Puerta de madera', 'Red door': 'Puerta roja', 'Blue door': 'Puerta azul', 'Arched door': 'Puerta en arco', 'Glass door': 'Puerta de cristal', 'Castle gate': 'Portón de castillo', 'Spaceship hatch 🚀': 'Escotilla espacial 🚀', 'Nothing': 'Nada', 'Chimney with smoke': 'Chimenea con humo', 'Solar panels': 'Placas solares', 'Satellite dish': 'Antena parabólica', 'Flag': 'Bandera', 'Weather rooster': 'Veleta de gallo', 'Wind turbine': 'Molino eólico', 'Christmas lights 🎄': 'Luces de Navidad 🎄', 'Telescope': 'Telescopio', 'Helicopter pad 🚁': 'Helipuerto 🚁', 'No fence': 'Sin valla', 'White picket fence': 'Valla blanca', 'Wooden fence': 'Valla de madera', 'Hedge': 'Seto', 'Stone wall': 'Muro de piedra', 'Fairy lights ✨': 'Guirnalda de luces ✨', 'Empty': 'Vacío', 'Oak tree': 'Roble', 'Pine tree': 'Pino', 'Apple tree': 'Manzano', 'Flower bed': 'Flores', 'Vegetable patch': 'Huerto', 'Garden bench': 'Banco', 'Barbecue': 'Barbacoa', 'Doghouse': 'Caseta de perro', 'Garden gnomes': 'Enanitos de jardín', 'Trampoline': 'Cama elástica', 'Swing set': 'Columpio', 'Pond with ducks': 'Estanque con patos', 'Family car': 'Coche familiar', 'Swimming pool': 'Piscina', 'Weser boat': 'Barco del Weser', 'Mini Corvey (Höxter)': 'Mini Corvey (Höxter)', 'Fountain': 'Fuente', 'Christmas tree 🎄': 'Árbol de Navidad 🎄', 'Snowman ⛄': 'Muñeco de nieve ⛄', 'Pumpkins 🎃': 'Calabazas 🎃', 'Easter eggs 🐣': 'Huevos de Pascua 🐣', 'Dinosaur statue 🦖': 'Estatua de dinosaurio 🦖', 'Landed UFO 🛸': 'OVNI aterrizado 🛸', 'Rocket 🚀': 'Cohete 🚀'}
_miss = [h["name"] for h in H if h["name"] not in ES and not h.get("es")]
assert not _miss, _miss
for h in H: h["name"] = h.pop("es", None) or ES[h["name"]]

if __name__ == "__main__":
    ids = [h["id"] for h in H]; assert len(ids) == len(set(ids))
    print(len(H), "Hausteile")
