type Props = {
  videoUrl: string;
};

export default function VideoPlayer({ videoUrl }: Props) {
  return (
    <div className="bg-[#111] rounded-lg overflow-hidden my-6 shadow-xl">
      <video controls className="w-full h-[450px] bg-black" poster="/images/video-placeholder.jpg">
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}