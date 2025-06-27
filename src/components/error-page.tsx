interface Props {
    message: string;
}

export const ErrorPage = ({ message }: Props) => {
    return (
        <div className="flex flex-col items-center justify-center pt-20 px-5">
            <div className="w-full max-w-xl mx-auto p-7 bg-rose-600/80 backdrop-blur-md ring-2 ring-rose-400 rounded-md">
                <h1 className="text-2xl font-extrabold text-center text-rose-300 mb-5">Error</h1>
                <p className="text-center text-rose-400 font-medium">{message}</p>
            </div>
        </div>
    )
}