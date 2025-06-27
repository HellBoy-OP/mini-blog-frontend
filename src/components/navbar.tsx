import Link from "next/link"

export const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
            <nav className="max-w-7xl mx-auto flex justify-between items-center p-4">
                <Link href={"/"}>
                    <div className="text-xl font-extrabold tracking-wider">Mini Blog</div>
                </Link>
                <div className="flex space-x-4">
                    <Link href={"/"} className="text-sm font-medium hover:underline hover:text-primary/70">Home</Link>
                    <Link href={"/admin"} className="text-sm font-medium hover:underline hover:text-primary/70">Admin</Link>
                </div>
            </nav>
        </header>
    )
}