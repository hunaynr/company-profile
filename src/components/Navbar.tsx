import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/stores/useAuth";
import { CgMenuRightAlt } from "react-icons/cg";
import { LuUser } from "react-icons/lu";
import { Link } from "react-router";

function Navbar() {
    const { user, logout } = useAuth();

    return (
        <div>
            <div className="h-2 bg-[#006B20]"></div>
            <div className="flex h-16 items-center justify-center gap-5 bg-[#FFFFFF] px-8 py-3 font-semibold md:gap-32 md:px-0">
                <div className="flex grow items-center md:justify-end">
                    <Link to="/">
                        <img
                            src="/logo.png"
                            alt="Logo"
                            className="h-16 object-cover"
                        />
                    </Link>
                </div>
                <div className="hidden grow-5 justify-between md:flex">
                    <div>
                        <Link to="/">
                            <p className="font-dettol-sans text-[#00571f]">
                                Home
                            </p>
                        </Link>
                    </div>
                    <div>
                        <Link to="/about">
                            <p className="font-dettol-sans text-[#00571f]">
                                About Us
                            </p>
                        </Link>
                    </div>
                    <div>
                        <Link to="/product">
                            <p className="font-dettol-sans text-[#00571f]">
                                Products
                            </p>
                        </Link>
                    </div>
                    <div>
                        <Link to="/team">
                            <p className="font-dettol-sans text-[#00571f]">
                                Teams
                            </p>
                        </Link>
                    </div>
                    <div>
                        <Link to="/blog">
                            <p className="font-dettol-sans text-[#00571f]">
                                Blogs
                            </p>
                        </Link>
                    </div>
                </div>
                <div className="grow">
                    <div className="flex items-center justify-end space-x-6 md:justify-start md:space-x-0">
                        {user ? (
                            <div className="flex items-center space-x-7">
                                <div className="flex items-center space-x-2">
                                    <LuUser className="text-3xl text-[#00571f]" />
                                    <p className="font-dettol-sans text-[#00571f]">
                                        {user?.name}
                                    </p>
                                </div>
                                <Button
                                    variant="ghost"
                                    onClick={logout}
                                    className="font-dettol-sans w-fit rounded-4xl border-[2.5px] border-red-500 bg-red-500 px-2 py-3 text-base text-white hover:cursor-pointer"
                                >
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <Link to="/login">
                                <Button
                                    variant="ghost"
                                    className="font-dettol-sans w-fit rounded-4xl border-[2.5px] border-white bg-[#00571f] px-2 py-3 text-base text-white hover:cursor-pointer"
                                >
                                    Login
                                </Button>
                            </Link>
                        )}
                        <div className="flex justify-end md:hidden">
                            <Sheet>
                                <SheetTrigger
                                    render={
                                        <CgMenuRightAlt className="text-4xl text-[#00571f] md:hidden" />
                                    }
                                />
                                <SheetContent className="gap-4">
                                    <SheetHeader>
                                        <SheetTitle className="text-center text-2xl font-bold text-[#00571f]">
                                            Menu
                                        </SheetTitle>
                                    </SheetHeader>
                                    <div className="grid gap-4 px-4">
                                        <div>
                                            <SheetClose
                                                render={
                                                    <Link to="/">
                                                        <p className="text-lg text-[#00571f]">
                                                            Home
                                                        </p>
                                                    </Link>
                                                }
                                            />
                                        </div>
                                        <div>
                                            <SheetClose
                                                render={
                                                    <Link to="/about">
                                                        <p className="text-lg text-[#00571f]">
                                                            About Us
                                                        </p>
                                                    </Link>
                                                }
                                            />
                                        </div>
                                        <div>
                                            <SheetClose
                                                render={
                                                    <Link to="/product">
                                                        <p className="text-lg text-[#00571f]">
                                                            Products
                                                        </p>
                                                    </Link>
                                                }
                                            />
                                        </div>
                                        <div>
                                            <SheetClose
                                                render={
                                                    <Link to="/team">
                                                        <p className="text-lg text-[#00571f]">
                                                            Teams
                                                        </p>
                                                    </Link>
                                                }
                                            />
                                        </div>
                                        <div>
                                            <SheetClose
                                                render={
                                                    <Link to="/blog">
                                                        <p className="text-lg text-[#00571f]">
                                                            Blogs
                                                        </p>
                                                    </Link>
                                                }
                                            />
                                        </div>
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Navbar;
