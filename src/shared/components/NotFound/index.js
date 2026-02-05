import Link from 'next/link';

const NotFoundComp = () => {
    return (
        <div className="text-center min-h-[80vh] h-full flex flex-col justify-center items-center p-4">
            <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
            <p className="text-lg mb-6">Sorry, the page you are looking for does not exist.</p>
            <Link href="/" >
            <p className="text-blue-500 hover:underline">
                Go back to Home
            </p>
            </Link>
        </div>
    );
};

export default NotFoundComp;