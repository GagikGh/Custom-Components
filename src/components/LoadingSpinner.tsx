

function LoadingSpinner() {
    return (
        <div className='w-fit mx-auto my-10 flex flex-col justify-center items-center gap-4'>
            <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            <p>Loading...</p>
        </div>
    );
}

export default LoadingSpinner;