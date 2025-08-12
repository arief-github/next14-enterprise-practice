const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      <p className="ml-4 text-lg text-gray-700">Loading...</p>
    </div>
);

export default LoadingSpinner;