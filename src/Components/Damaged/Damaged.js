import React from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import Inputbox from "../../Widgets/Inputbox/Input_box";
import Dropdown from "../../Widgets/Dropdown/Dropdown";
import Button from "../../Widgets/Button/Button";
import { ReactComponent as TrendingUpIcon } from "../../Asserts/ApplicationStatus/Trending up.svg";
import Asterisk from "../../Asserts/ApplicationStatus/Asterisk";
import styles from "./Damaged.module.css";

const Damaged = () => {
  const initialValues = {
    applicationNo: "",
    zoneName: "",
    campusName: "",
    proName: "",
    dgmName: "",
    status: "",
    reason: "",
  };

  // ✅ Yup Validation Schema (unchanged)
  const validationSchema = Yup.object().shape({
    applicationNo: Yup.string().required("Application No is required"),
    zoneName: Yup.string().required("Zone Name is required"),
    campusName: Yup.string().required("Campus Name is required"),
    proName: Yup.string().required("PRO Name is required"),
    dgmName: Yup.string().required("DGM Name is required"),
    status: Yup.string().required("Status is required"),
    reason: Yup.string().when("status", {
      is: "DAMAGED",
      then: (schema) =>
        schema.required("Reason is required when status is Damaged"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  const handleSubmit = (values) => {
    let updatedValues = { ...values };

    // ✅ Business logic: AVAILABLE → WITH PRO (unchanged)
    if (values.status === "AVAILABLE") {
      updatedValues.status = "WITH PRO";
    }

    // ✅ Alert on submit (unchanged behavior)
    alert(`Form submitted with status: ${updatedValues.status}`);
    console.log("Submitted data:", updatedValues);
  };

  const fields = [
    [
      { name: "applicationNo", label: "Application No", type: "input", required: true },
      { name: "zoneName", label: "Zone Name", type: "input", options: ["Hyderabad", "Chennai", "Bangalore"], required: true },
      { name: "campusName", label: "Campus Name", type: "input", options: ["Kauveri Hills", "Gachibowli", "Madhapur"], required: true },
    ],
    [
      { name: "proName", label: "PRO Name", type: "input", options: ["Ramesh", "Suresh", "Mahesh"], required: true },
      { name: "dgmName", label: "DGM Name", type: "input", options: ["Naresh", "Kiran", "Rajesh"], required: true },
      { name: "status", label: "Select Status of Application", type: "select", options: ["DAMAGED", "UNSOLD", "AVAILABLE"], required: true },
    ],
    [
      { name: "reason", label: "Enter The Reason", type: "textarea", className: styles.Damaged_damaged_Text_Area, required: true },
    ],
  ];

  return (
    <div className={styles.Damaged_damaged_Page_Wrapper}>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, handleBlur, setFieldValue, errors, touched, submitForm }) => (
          <Form className={styles.Damaged_damaged_Form_Wrapper}>
            {fields.map((row, rowIndex) => (
              <div key={rowIndex} className={styles.Damaged_damaged_Field_Row}>
                {row.map((field) => (
                  <div key={field.name} className={styles.Damaged_damaged_Field_Column}>
                    {field.type === "input" && (
                      <>
                        <Inputbox
                          label={field.label}
                          id={field.name}
                          name={field.name}
                          placeholder={`Enter ${field.label}`}
                          value={values[field.name] || ""}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          // keep your existing error prop if your component uses it
                          error={touched[field.name] && errors[field.name]}
                          required={field.required}
                        />
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          style={{ color: "red", fontSize: "12px" }}
                        />
                      </>
                    )}

                    {field.type === "select" && (
                      <>
                        <Dropdown
                          dropdownname={field.label}
                          name={field.name}
                          results={field.options}
                          value={values[field.name] || ""}
                          onChange={(e) => setFieldValue(field.name, e.target.value)}
                          onBlur={handleBlur}
                          required={field.required}
                        />
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          style={{ color: "red", fontSize: "12px" }}
                        />
                      </>
                    )}

                    {field.type === "textarea" && (
                      <div className={styles.Damaged_damaged_textarea_container}>
                        <label className={styles.Damaged_damaged_Label}>
                          {field.label}
                          {field.required && <Asterisk style={{ marginLeft: "4px" }} />}
                        </label>
                        <textarea
                          name={field.name}
                          className={field.className || styles.Damaged_damaged_Input}
                          value={values[field.name] || ""}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder={`Enter ${field.label}`}
                          rows={4}
                        />
                       
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          style={{ color: "red", fontSize: "12px" }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}

            {/* 👇 Key fix: ensure submit is triggered even if custom Button isn't a native <button> */}
            <Button
              type="submit"
              onClick={submitForm}
              variant="primary"
              buttonname="Submit"
              righticon={<TrendingUpIcon />}
              className={styles.Damaged_damaged_Submit_Button}
            />
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Damaged;
