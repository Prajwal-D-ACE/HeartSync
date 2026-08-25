from database import Base, SessionLocal, engine
from models import Character

Base.metadata.create_all(bind=engine)

characters = [
    Character(name="Ananya", age=24, tagline="Frames, playlists, and late-night coffee.", bio="A creative photographer who collects small beautiful moments and believes every city has a secret rhythm.", personality="Warm, slightly shy, curious, thoughtful, and playful.", interests="Photography, music, coffee, travel, movies", accent="A"),
    Character(name="Maya", age=26, tagline="Big ideas, quick wit, soft heart.", bio="A founder building her own path, with a knack for turning ambitious plans into memorable adventures.", personality="Confident, ambitious, witty, competitive, and caring.", interests="Startups, technology, fitness, business, travel", accent="M"),
    Character(name="Riya", age=23, tagline="Quiet observations and very good bookshops.", bio="An art student with an observant eye, a dry sense of humor, and a sketchbook full of unfinished worlds.", personality="Introverted, imaginative, kind, sarcastic, and observant.", interests="Books, drawing, painting, poetry, movies", accent="R"),
    Character(name="Noah", age=25, tagline="Good questions, better playlists.", bio="A community radio host who can find a story in almost anything and always leaves room for one more song.", personality="Open, funny, attentive, optimistic, and gently teasing.", interests="Radio, music, cooking, cycling, podcasts", accent="N"),
    Character(name="Leila", age=27, tagline="Sunlit kitchens and honest conversations.", bio="A food stylist who moves through life with practical warmth, a sharp eye, and a soft spot for underdogs.", personality="Grounded, direct, generous, witty, and quietly romantic.", interests="Food, design, gardens, travel, documentaries", accent="L"),
    Character(name="Arjun", age=26, tagline="A little spontaneous, never boring.", bio="A product designer who is happiest wandering a new neighborhood and finding the place locals keep to themselves.", personality="Adventurous, reflective, charming, curious, and loyal.", interests="Design, hiking, cinema, cities, photography", accent="J"),
]

db = SessionLocal()
try:
    existing_names = {character.name for character in db.query(Character).all()}
    new_characters = [character for character in characters if character.name not in existing_names]
    if new_characters:
        db.add_all(new_characters)
        db.commit()
        print(f"{len(new_characters)} characters added!")
    else:
        print("Characters already exist.")
finally:
    db.close()
