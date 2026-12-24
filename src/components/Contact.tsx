import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link } from "react-router";
import { Textarea } from "@/components/ui/textarea";
import { FaLinkedin } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { FaGithubSquare } from "react-icons/fa";
import { useState } from "react";

interface Data {
    name: string;
    email: string;
    message: string;
}

function Contact() {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const [data, setData] = useState<Data[]>([]);

    // console.log(`Name: ${name}, Email: ${email}, Message: ${message}`);

    // console.log(`Data: ${data}`);

    const resetData = () => {
        setName("");
        setEmail("");
        setMessage("");
    };

    const saveData = () => {
        if (!name || !email || !message)
            return alert("Please fill out all the data!");

        const temp = [...data];
        temp.push({ name: name, email: email, message: message });
        setData(temp);

        setName("");
        setEmail("");
        setMessage("");
    };

    return (
        <div className="bg-[#fff0f4]">
            <div className="container mx-auto px-8 pt-32 md:px-0">
                <h1 className="pb-20 text-center text-7xl font-semibold">
                    Contact
                </h1>
                <div className="container mx-auto grid space-y-8 pb-24 md:grid-cols-10 md:space-y-0">
                    <div className="flex justify-center space-x-10 md:col-span-3 md:flex-col md:justify-start md:space-y-5 md:space-x-0">
                        <div className="flex items-center space-x-4">
                            <Link to="mailto:hunaynr@gmail.com" target="_blank">
                                <BiLogoGmail className="text-6xl md:text-4xl" />
                            </Link>
                            <p className="hidden md:block">hunaynr@gmail.com</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link
                                to="https://id.linkedin.com/in/hunayn-risatayn-ba9a68278"
                                target="_blank"
                            >
                                <FaLinkedin className="text-6xl md:text-4xl" />
                            </Link>
                            <Link
                                to="https://id.linkedin.com/in/hunayn-risatayn-ba9a68278"
                                target="_blank"
                                className="hidden text-blue-500 md:block"
                            >
                                LinkedIn
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link
                                to="https://github.com/hunaynr"
                                target="_blank"
                            >
                                <FaGithubSquare className="text-6xl md:text-4xl" />
                            </Link>
                            <Link
                                to="https://github.com/hunaynr"
                                target="_blank"
                                className="hidden text-blue-500 md:block"
                            >
                                GitHub
                            </Link>
                        </div>
                    </div>
                    <hr className="block border border-black opacity-30 md:hidden" />
                    <div className="pt-4 md:col-span-5 md:pt-0 md:pr-14">
                        <FieldGroup>
                            <Field>
                                <FieldLabel
                                    htmlFor="fieldgroup-name"
                                    className="text-base font-semibold"
                                >
                                    Name
                                </FieldLabel>
                                <Input
                                    id="fieldgroup-name"
                                    name="field-group-name"
                                    placeholder="Jordan Lee"
                                    onChange={(e) => setName(e.target.value)}
                                    value={name}
                                    className="border border-black"
                                />
                            </Field>
                            <Field>
                                <FieldLabel
                                    htmlFor="fieldgroup-email"
                                    className="text-sm font-semibold"
                                >
                                    Email
                                </FieldLabel>
                                <Input
                                    id="fieldgroup-email"
                                    name="fieldgroup-email"
                                    type="email"
                                    placeholder="name@example.com"
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                    className="border border-black"
                                />
                            </Field>
                            <Field>
                                <FieldLabel
                                    htmlFor="textarea-message"
                                    className="text-sm font-semibold"
                                >
                                    Message
                                </FieldLabel>
                                <Textarea
                                    id="textarea-message"
                                    name="textarea-message"
                                    placeholder="Write your message here..."
                                    onChange={(e) => setMessage(e.target.value)}
                                    value={message}
                                    className="border border-black"
                                />
                            </Field>
                            <Field orientation="horizontal">
                                <Button
                                    type="reset"
                                    variant="outline"
                                    className="text-sm"
                                    onClick={resetData}
                                >
                                    Reset
                                </Button>
                                <Button
                                    type="submit"
                                    className="text-sm"
                                    onClick={saveData}
                                >
                                    Submit
                                </Button>
                            </Field>
                        </FieldGroup>
                    </div>
                    <div className="md:col-span-2">
                        <img src="/bottle-1.png" alt="message" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
