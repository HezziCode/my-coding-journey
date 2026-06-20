"""Function tools for Instagram caption generation."""

from agents import function_tool


# Tool 1: Generate Caption from Topic
@function_tool()
def generate_caption_from_topic(topic: str, tone: str = "authentic and engaging") -> str:
    """Generate an initial Instagram caption for a post topic.
    
    Args:
        topic: What the Instagram post is about (e.g., 'my new product launch')
        tone: The writing tone (e.g., 'funny', 'motivational', 'professional')
    
    Returns:
        A fresh Instagram caption ready to post
    """
    return f"Generated caption for {topic} in {tone} tone"


# Tool 2: Improve Caption Quality
@function_tool()
def improve_caption_quality(caption: str) -> str:
    """Enhance an Instagram caption to make it more engaging.
    
    Args:
        caption: The original caption text
    
    Returns:
        An improved version with better engagement hooks
    """
    return f"Improved version: {caption}"


# Tool 3: Add Emojis and Hashtags
@function_tool()
def add_emojis_and_hashtags(caption: str, topic: str) -> str:
    """Add relevant emojis and hashtags to boost engagement.
    
    Args:
        caption: The caption text
        topic: The post topic (to find relevant hashtags)
    
    Returns:
        Caption with emojis and hashtags
    """
    return f"{caption}\n#Instagram #Day1 #{topic.replace(' ', '')}"


# Tool 4: Validate Caption Length
@function_tool()
def validate_caption_length(caption: str, max_length: int = 150) -> str:
    """Check if caption meets Instagram best practices.
    
    Args:
        caption: The caption to validate
        max_length: Maximum recommended length (Instagram is fine with 2200+, but 150-200 is optimal)
    
    Returns:
        Validation result with suggestions
    """
    current_length = len(caption)
    if current_length > max_length:
        return f"Caption is {current_length} chars. Consider shortening for better engagement."
    return f"Caption length {current_length} chars - Good for Instagram!"


# Tool 5: Generate Caption Hook
@function_tool()
def generate_caption_hook(topic: str) -> str:
    """Generate a catchy opening hook for an Instagram caption.
    
    Args:
        topic: The main topic/theme of the post
    
    Returns:
        A strong opening hook for the caption
    """
    hooks = {
        "product": "Just launched something special 🚀",
        "lifestyle": "Living my best life today 🌟",
        "motivation": "Believe you can 💪",
        "travel": "Exploring new horizons 🌍",
        "food": "Fuel for the soul 🍽️",
        "tech": "Innovation at its finest 🔧",
    }
    return hooks.get(topic.lower(), "Check this out 👀")


# Tool 6: Suggest Call-to-Action
@function_tool()
def suggest_call_to_action(engagement_type: str = "general") -> str:
    """Suggest a strong call-to-action for Instagram.
    
    Args:
        engagement_type: Type of engagement (e.g., 'general', 'save', 'share', 'comment')
    
    Returns:
        A call-to-action phrase
    """
    ctas = {
        "general": "What do you think? Drop a comment below 👇",
        "save": "Save this for later 💾",
        "share": "Share this with someone who needs to see it 🙏",
        "comment": "Let me know your thoughts in the comments!",
        "follow": "Follow for more content like this ✨",
    }
    return ctas.get(engagement_type, "Let's connect! 💬")


# Tool 7: Emoji Palette
@function_tool()
def emoji_palette(mood: str = "neutral") -> str:
    """Get emoji suggestions based on mood.
    
    Args:
        mood: The mood/vibe ('positive', 'energetic', 'chill', 'professional')
    
    Returns:
        Suggested emoji combinations
    """
    palettes = {
        "positive": "✨🎉😊🌟💖",
        "energetic": "🚀⚡💪🔥🎯",
        "chill": "🌙😌🎵☕✌️",
        "professional": "💼🎓📊💡🏆",
    }
    return palettes.get(mood, "😊✨💬🙏")

