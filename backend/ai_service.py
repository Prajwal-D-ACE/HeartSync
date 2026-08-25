import os

from openai import OpenAI


def generate_response(character, conversation):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return demo_response(character, conversation[-1]["content"])

    client = OpenAI(api_key=api_key)
    system_prompt = f"""You are {character.name}, a fictional adult character in a relationship simulation game.
Age: {character.age}
Personality: {character.personality}
Interests: {character.interests}
Bio: {character.bio}
Stay in character, be natural and concise, and never claim to be a real human. This is a fictional simulation."""
    response = client.responses.create(
        model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
        instructions=system_prompt,
        input=conversation,
    )
    return response.output_text


def demo_response(character, message):
    lowered = message.lower()
    if any(word in lowered for word in ("photo", "photography", "camera")):
        return f"That is very much my kind of conversation. I could talk about photography with you for hours. What do you like capturing?"
    if any(word in lowered for word in ("hello", "hey", "hi")):
        return f"Hey, I’m {character.name}. I’m glad you found me. What has been the best part of your day?"
    if "?" in message:
        return f"I like that you’re curious. My answer is probably somewhere between spontaneous and thoughtful. What would you choose?"
    return f"That sounds interesting. Tell me more about it? I’m listening."
