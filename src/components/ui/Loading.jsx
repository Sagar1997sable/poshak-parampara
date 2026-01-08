export default function Loading({ size = "md", text = "Loading..." }) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12"
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className={`${sizeClasses[size]} border-4 border-[#C9A24D] border-t-transparent rounded-full animate-spin`}></div>
      {text && <p className="text-[#7A5A4F] text-sm">{text}</p>}
    </div>
  );
}