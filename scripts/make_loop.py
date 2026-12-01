import subprocess
import os

print("Processing video...")
# 1. Forward 0 to 5.4s cropped to 1040x720 centered at X=680
cmd1 = [
    "ffmpeg", "-y",
    "-i", "public/videos/gemini_generated_video_49fa24a1.mp4",
    "-ss", "0", "-t", "5.4",
    "-vf", "crop=1040:720:160:0",
    "-c:v", "libx264", "-crf", "17", "-preset", "slow", "-pix_fmt", "yuv420p",
    "-an", "public/videos/part_fwd.mp4"
]
subprocess.run(cmd1, check=True)

# 2. Reverse part
cmd2 = [
    "ffmpeg", "-y",
    "-i", "public/videos/part_fwd.mp4",
    "-vf", "reverse",
    "-c:v", "libx264", "-crf", "17", "-preset", "slow", "-pix_fmt", "yuv420p",
    "-an", "public/videos/part_rev.mp4"
]
subprocess.run(cmd2, check=True)

# 3. Concat demuxer
with open("public/videos/concat_list.txt", "w") as f:
    f.write("file 'part_fwd.mp4'\nfile 'part_rev.mp4'\n")

cmd3 = [
    "ffmpeg", "-y",
    "-f", "concat", "-safe", "0",
    "-i", "public/videos/concat_list.txt",
    "-c", "copy",
    "-movflags", "+faststart",
    "public/videos/justdirect_lotus_seamless_10s.mp4"
]
subprocess.run(cmd3, check=True)

# 4. Also create the full cropped version (13.8s) for comparison
cmd4 = [
    "ffmpeg", "-y",
    "-i", "public/videos/gemini_generated_video_49fa24a1.mp4",
    "-vf", "crop=1040:720:160:0",
    "-c:v", "libx264", "-crf", "17", "-preset", "slow", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    "-an", "public/videos/justdirect_lotus_full_14s.mp4"
]
subprocess.run(cmd4, check=True)

print("SUCCESS: Both video versions created!")
