
import TimelineHeader from "./timeline/TimelineHeader";
import TimelineContent from "./timeline/TimelineContent";
import TimelineFooter from "./timeline/TimelineFooter";

const CompanyTimeline = () => {
  return (
    <section className="py-20 overflow-hidden bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <TimelineHeader />
        <TimelineContent />
        <TimelineFooter />
      </div>
    </section>
  );
};

export default CompanyTimeline;
