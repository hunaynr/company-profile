import { Spinner } from "./ui/spinner";

function Loading() {
    return (
        <div className="h-screen">
            <div className="flex h-full items-center justify-center">
                <Spinner data-icon="inline-start" className="size-8" />{" "}
                <p className="text-lg">Loading</p>
            </div>
        </div>
    );
}

export default Loading;
