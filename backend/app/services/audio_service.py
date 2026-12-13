import subprocess
from pathlib import Path


def extract_audio(video_path: str, output_path: str):
    Path(output_path).parent.mkdir(
        parents=True,
        exist_ok=True
    )

    command = [
        "ffmpeg",
        "-i", video_path,
        "-vn",
        "-acodec", "libmp3lame",
        "-q:a", "2",
        output_path,
        "-y",
    ]

    subprocess.run(
        command,
        check=True
    )

    return output_path