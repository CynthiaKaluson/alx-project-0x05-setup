import { GeneratedImageProps } from "@/interfaces";

const ImageCard: React.FC<GeneratedImageProps> = ({ imageUrl, prompt, width, action }) => {
  return (
    <div onClick={() => action(imageUrl)} className="mt-6 border hover:cursor-pointer bg-white rounded-lg shadow-md">
      <img src={imageUrl} alt={prompt} className={`w-full max-w-md rounded-t-lg shadow-lg`} />
      <div className="p-4">
        <h2 className={`${width ? 'text-sm' : 'text-xl'} font-semibold mt-2 text-gray-900`}>Your Prompt:</h2>
        <p className={`${width ? 'text-xs' : 'text-lg'} text-gray-800 mb-2`}>{prompt}</p>
      </div>
    </div>
  )
}

export default ImageCard;
