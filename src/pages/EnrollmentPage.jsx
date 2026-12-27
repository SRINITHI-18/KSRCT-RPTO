import PageSectionNav from "../components/PageSectionNav.jsx";
import Enroll from "./Enroll.jsx";
import "./EnrollmentPage.css";

const courses = [
  {
    id: "small",
    title: "Small Category Drone Pilot Course",
    fee: "12,000",
    features: [
      "Up to 5 kg",
      "5 Days of Training",
      "Aviation Regulations & Flight Fundamentals",
      "Drone Systems & Technical Knowledge",
      "Flight Safety & Payload Operations",
      "Simulator & Practical Laboratory",
      "Practical Flight Training & Assessment",
    ],
  },
  {
    id: "medium",
    title: "Medium Category Drone Pilot Course",
    fee: "17,000",
    features: [
      "Above 25 kg + Payload",
      "5 Days of Training",
      "Advanced Aviation Regulations & Flight Principles",
      "Medium Drone Systems & Engineering",
      "Payload, Engine & Maintenance",
      "Simulator & Technical Laboratory",
      "Practical Flight Training & Assessment",
    ],
  },
  {
    id: "small-medium",
    title: "Small & Medium Category Drone Pilot Course",
    fee: "24,000",
    features: [
      "Both Small and Medium Categories",
      "7 Days of Training",
      "Aviation Regulations & Flight Fundamentals",
      "Drone Systems & Meteorology",
      "Flight Safety & Technical Operations",
      "Simulator & Laboratory Training",
      "Small Category Practical Flying",
      "Medium Category Technical & Flight Training",
      "Advanced Flying & Final Assessment",
    ],
  },
];

export default function EnrollmentPage() {
  return (
    <>
      
      {/* ENROLLMENT PAGE SUBNAV START */}
      <PageSectionNav
        label="Enrollment page sections"
        items={[
          {
            id: "courses",
            label: "Courses & Fees",
            href: "#rpto-enrollment-courses",
          },
          {
            id: "form",
            label: "Enrollment Form",
            href: "#rpto-enrollment-form",
          },
          {
            id: "help",
            label: "Help Desk",
            href: "#help-desk",
          },
        ]}
      />
      {/* ENROLLMENT PAGE SUBNAV END */}

      <section id="rpto-enrollment-courses"
        className="rpto-course-pricing"
        aria-labelledby="course-pricing-heading"
      >
        <div className="rpto-course-pricing__inner">
          <h2
            id="course-pricing-heading"
            className="rpto-course-pricing__heading"
          >
            Enroll Now
          </h2>

          <div className="rpto-course-pricing__grid">
            {courses.map((course) => (
              <article className="rpto-price-card" key={course.id}>
                <h3 className="rpto-price-card__title">
                  {course.title}
                </h3>

                

                <div className="rpto-price-card__price">
                  {course.fee ? (
                    <>
                      <span className="rpto-price-card__currency">
                        &#8377;
                      </span>
                      <strong>{course.fee}</strong>
                      <span className="rpto-price-card__gst">+ 18%GST + Accommodation</span>
                    </>
                  ) : (
                    <span className="rpto-price-card__pending">
                      Fee to be confirmed
                    </span>
                  )}
                </div>

                <ul className="rpto-price-card__features" role="list">
                  {course.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <a
                  className="rpto-price-card__enroll"
                  href="#rpto-enrollment-form"
                  aria-label={"Enroll in " + course.title}
                >
                  Enroll
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div
        id="rpto-enrollment-form"
        className="rpto-enrollment-form-target"
        tabIndex={-1}
      >
        <Enroll />
      </div>
    </>
  );
}