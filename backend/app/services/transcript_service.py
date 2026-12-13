import whisper
from youtube_transcript_api import (
    YouTubeTranscriptApi,
    RequestBlocked,
    IpBlocked,
    NoTranscriptFound,
    TranscriptsDisabled,
    VideoUnavailable,
)
import os
from langchain_groq import ChatGroq

def extract_transcript(video_id: str):

    api = YouTubeTranscriptApi()

    try:
        try:
            transcript = api.fetch(
                video_id,
                languages=["en"],
            )

            language = "en"

        except NoTranscriptFound:
            transcript = api.fetch(
                video_id,
                languages=["hi"],
            )

            language = "hi"

        text = " ".join(
            snippet.text for snippet in transcript
        )

        return text, language

    except (RequestBlocked, IpBlocked):
        raise Exception(
            "YouTube is currently blocking transcript requests "
            "from this IP address."
        )

    except TranscriptsDisabled:
        raise Exception(
            "Transcripts are disabled for this video."
        )

    except NoTranscriptFound:
        raise Exception(
            "No transcript was found for this video."
        )

    except VideoUnavailable:
        raise Exception(
            "The YouTube video is unavailable."
        )


def translate_to_english(text: str):

    chat_model = ChatGroq(
        model="openai/gpt-oss-20b",
        api_key=os.getenv("GROQ_API_KEY"),
    )

    prompt = f"""
Translate the following Hindi transcript into clear English.

Keep the original meaning and technical terminology.
Do not summarize.
Do not add information that is not present in the transcript.

Transcript:
{text}
"""

    response = chat_model.invoke(prompt)

    return response.content


#using whisper model to transcribe the audio from videos that don't have captions
def transcribe_audio(audio_path: str):
    model = whisper.load_model("base")

    result = model.transcribe(audio_path)

    return result["text"]



#Cleaning Transcript - removing symbols , space
def clean_transcript(text: str):

    text = text.replace("\n", " ")
    text = text.replace("♪", "")

    while "[]" in text:
        text = text.replace("[]", "")

    return " ".join(text.split())