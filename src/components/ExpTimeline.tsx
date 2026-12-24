import {
    Timeline,
    TimelineContent,
    TimelineDate,
    TimelineHeader,
    TimelineIndicator,
    TimelineItem,
    TimelineSeparator,
    TimelineTitle,
} from "@/components/reui/timeline";

function ExpTimeline() {
    const roadmap = [
        {
            id: 1,
            date: "Jan 2025",
            title: "Coding Teacher - Ruangguru",
            description: `<li />Explain the students logical thinking used in programming by connecting pieces of blocks using MIT Scratch App<br /><li />Help student spot errors, unexpected program flow and any other faults then solve the problem`,
        },
        {
            id: 2,
            date: "Feb 2025",
            title: "Admin Operations - Rise Hub Building",
            description:
                "<li />Gather daily expenses receipt and input the data into Spreadsheet<br /><li />Keep the office equipment data accurate and up to date",
        },
    ];

    return (
        <div className="bg-[#fff0fc]">
            <div className="container mx-auto px-8 pt-32 md:px-0">
                <h1 className="flex justify-center pb-20 text-6xl font-semibold md:px-0 md:pb-24 md:text-7xl">
                    Experience
                </h1>
                <Timeline
                    defaultValue={2}
                    className="container mx-auto w-full max-w-2xl pb-24"
                >
                    {roadmap.map((item) => (
                        <TimelineItem
                            key={item.id}
                            step={item.id}
                            className="sm:group-data-[orientation=vertical]/timeline:ms-32"
                        >
                            <TimelineHeader>
                                <TimelineSeparator />
                                <TimelineDate className="text-base sm:group-data-[orientation=vertical]/timeline:absolute sm:group-data-[orientation=vertical]/timeline:-left-32 sm:group-data-[orientation=vertical]/timeline:w-20 sm:group-data-[orientation=vertical]/timeline:text-right">
                                    {item.date}
                                </TimelineDate>
                                <TimelineTitle className="text-base sm:-mt-0.5">
                                    {item.title}
                                </TimelineTitle>
                                <TimelineIndicator />
                            </TimelineHeader>
                            <TimelineContent
                                className="pl-5 text-justify text-base"
                                dangerouslySetInnerHTML={{
                                    __html: item.description,
                                }}
                            ></TimelineContent>
                        </TimelineItem>
                    ))}
                </Timeline>
            </div>
        </div>
    );
}

export default ExpTimeline;
