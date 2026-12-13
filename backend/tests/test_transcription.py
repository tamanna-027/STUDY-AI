from app.services.transcript_service import (
    transcribe_audio,
    clean_transcript,
)


audio_path = "audio/DBMS.mp3"

transcript = transcribe_audio(audio_path)

cleaned_transcript = clean_transcript(transcript)

print("\n==============================")
print("TRANSCRIPT")
print("==============================")

print(cleaned_transcript)