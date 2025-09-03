import React from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import Inputbox from "../../../Widgets/Inputbox/Input_box";
import Dropdown from "../../../Widgets/Dropdown/Dropdown";
import styles from "./StudentInformation.module.css";
import StudentInfoHeader from "./StudentInfoHeader";

const StudentInformation = ({ onNext, saleData = null }) => {
  const initialValues = {
    admissionNo: saleData?.applicationNo || "25700006",
    studentName: saleData?.studentName || "",
    surname: saleData?.surname || "",
    parentName: saleData?.fatherName || "",
    gender: saleData?.gender || "Male",
    applicationFee: saleData?.amount || saleData?.appFeeAmount || saleData?.appFee || "",
    confirmationAmount: "",
    firstYearConcession: saleData?.yearConcession1st || "",
    secondYearConcession: saleData?.yearConcession2nd || "",
    thirdYearConcession: saleData?.yearConcession3rd || "",
    reasonForConcession: saleData?.reason || "General Concession",
  };

  React.useEffect(() => {
    console.log("StudentInformation populated from Sale:", initialValues);
  }, [saleData]);

  const fields = [
    { label: "Admission No.", name: "admissionNo", disabled: true },
    { label: "Student Name", name: "studentName", disabled: true },
    { label: "Surname", name: "surname", disabled: true },
    { label: "Parent Name", name: "parentName", disabled: true },
    { label: "Application Fee", name: "applicationFee", disabled: true },
    { label: "Confirmation Amount", name: "confirmationAmount", required: true },
    { label: "1st Year Concession", name: "firstYearConcession" },
    { label: "2nd Year Concession", name: "secondYearConcession" },
    { label: "3rd Year Concession", name: "thirdYearConcession" },
  ];

  const reasonOptions = ["General Concession", "Merit Based", "Staff Child"];

  const headerItems = [
    { label: "Application No", value: "MPC" },
    { label: "PRO Name", value: "Direct Walkin" },
    { label: "PRO Mobile No", value: "Inter with NPL" },
    { label: "PRO Campus", value: "Residential" },
  ];

  const validationSchema = Yup.object().shape({
    confirmationAmount: Yup.number()
      .typeError("Amount must be a valid number.")
      .positive("Amount must be a valid number.")
      .required("This field is required."),
    firstYearConcession: Yup.number()
      .typeError("Amount must be a valid number.")
      .min(0, "Amount must be a valid number.")
      .nullable(true),
    secondYearConcession: Yup.number()
      .typeError("Amount must be a valid number.")
      .min(0, "Amount must be a valid number.")
      .nullable(true),
    thirdYearConcession: Yup.number()
      .typeError("Amount must be a valid number.")
      .min(0, "Amount must be a valid number.")
      .nullable(true),
    reasonForConcession: Yup.string().when(
      ["firstYearConcession", "secondYearConcession", "thirdYearConcession"],
      {
        is: (f1, f2, f3) =>
          !!(parseFloat(f1) > 0 || parseFloat(f2) > 0 || parseFloat(f3) > 0),
        then: (schema) => schema.required("This field is required."),
        otherwise: (schema) => schema.notRequired(),
      }
    ),
  });

  return (
    <div className={styles.Student_Information_studentInfoContainer}>
      <StudentInfoHeader items={headerItems} />

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          const concessions =
            Number(values.firstYearConcession || 0) +
            Number(values.secondYearConcession || 0) +
            Number(values.thirdYearConcession || 0);

          const totalFee = Number(values.applicationFee || 0) + Number(values.confirmationAmount || 0);

          if (concessions > totalFee) {
            alert("Concession exceeds allowed maximum.");
            return;
          }

          console.log("StudentInformation submitted:", values);
          onNext(values);
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className={styles.Student_Information_studentFormContainer}>
            <div className={styles.Student_Information_studentFormGrid}>
              {fields.map((f) =>
                f.name === "parentName" ? (
                  <React.Fragment key={f.name}>
                    <Inputbox
                      label={f.label}
                      name={f.name}
                      value={values[f.name]}
                      onChange={(e) => setFieldValue(f.name, e.target.value)}
                      disabled={f.disabled || false}
                      required={f.required || false}
                    />
                    <div className={styles.Student_Information_studentFormGroup}>
                      <label className={styles.Student_Information_studentFormLabel}>Gender</label>
                      <div className={styles.Student_Information_studentGenderButtons}>
                        {["Male", "Female"].map((g) => (
                          <div
                            key={g}
                            type="button"
                            className={`${styles.Student_Information_studentGenderBtn} ${
                              values.gender === g
                                ? styles.Student_Information_studentGenderBtnActive
                                : ""
                            }`}
                            onClick={() => setFieldValue("gender", g)}
                          >
                            {g}
                          </div>
                        ))}
                      </div>
                    </div>
                  </React.Fragment>
                ) : (
                  <div key={f.name}>
                    <Inputbox
                      label={f.label}
                      name={f.name}
                      value={values[f.name]}
                      onChange={(e) => setFieldValue(f.name, e.target.value)}
                      disabled={f.disabled || false}
                      required={f.required || false}
                    />
                    <ErrorMessage
                      name={f.name}
                      component="div"
                      style={{ color: "red", fontSize: "12px" }}
                    />
                  </div>
                )
              )}

              <div>
                <Dropdown
                  dropdownname="Reason For Concession"
                  results={reasonOptions}
                  value={values.reasonForConcession}
                  onChange={(e) =>
                    setFieldValue("reasonForConcession", e.target.value)
                  }
                  name="reasonForConcession"
                 
                />
                <ErrorMessage
                  name="reasonForConcession"
                  component="div"
                  style={{ color: "red", fontSize: "12px" }}
                />
              </div>
            </div>

            <div className={styles.Student_Information_studentFormFooter}>
              <button type="submit" className={styles.Student_Information_studentNextBtn}>
                Proceed to Add Payment Info
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="24"
                  viewBox="0 0 25 24"
                  fill="none"
                >
                  <path
                    d="M5.5 11C4.94772 11 4.5 11.4477 4.5 12C4.5 12.5523 4.94772 13 5.5 13V11ZM21.2071 12.7071C21.5976 12.3166 21.5976 11.6834 21.2071 11.2929L14.8431 4.92893C14.4526 4.53841 13.8195 4.53841 13.4289 4.92893C13.0384 5.31946 13.0384 5.95262 13.4289 6.34315L19.0858 12L13.4289 17.6569C13.0384 18.0474 13.0384 18.6805 13.4289 19.0711C13.8195 19.4616 14.4526 19.4616 14.8431 19.0711L21.2071 12.7071ZM5.5 12V13H20.5V12V11H5.5V12Z"
                    fill="white"
                  />
                </svg>
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default StudentInformation;