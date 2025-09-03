import React, { useState, useEffect } from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import Inputbox from "../../../Widgets/Inputbox/Input_box";
import Dropdown from "../../../Widgets/Dropdown/Dropdown";
import Button from "../../../Widgets/Button/Button";
import {ReactComponent as TrendingUpIcon} from "../../../Asserts/ApplicationStatus/Trending up.svg";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
} from "@mui/material";
import styles from "./PaymentInformation.module.css";
import StudentInfoHeader from "../StudentInformation/StudentInfoHeader";

const dropdownFields = [
  { label: "Join Year", name: "joinYear", options: ["2023", "2024"], required: true },
  { label: "Stream", name: "stream", options: ["MPC", "BIPC"], required: true },
  { label: "Program", name: "program", options: ["Regular", "Integrated"], required: true },
  { label: "Exam Program", name: "examProgram", options: ["JEE", "NEET"], required: true },
  { label: "Course Name", name: "courseName", options: ["Course A", "Course B"], searchable: true, required: true },
  { label: "Batch Name", name: "batchName", options: ["Batch 1", "Batch 2"], searchable: true, required: true },
  { label: "Section", name: "section", options: ["A", "B"], required: true },
];

const inputFields = [
  { label: "Course Batch Start Date", name: "startDate", type: "date", required: true },
  { label: "Course Batch End Date", name: "endDate", type: "date", required: true },
  { label: "Course Fee", name: "courseFee", placeholder: "Enter Fee", required: true },
];

const headerItems = [
  { label: "Application No", value: "MPC" },
  { label: "PRO Name", value: "Direct Walkin" },
  { label: "PRO Mobile No", value: "Inter with NPL" },
  { label: "PRO Campus", value: "Residential" },
];

const validationSchema = Yup.object().shape({
  joinYear: Yup.string().required("This field is required"),
  stream: Yup.string().required("This field is required"),
  program: Yup.string().required("This field is required"),
  examProgram: Yup.string().required("This field is required"),
  courseName: Yup.string().required("This field is required"),
  batchName: Yup.string().required("This field is required"),
  section: Yup.string().required("This field is required"),
  startDate: Yup.date().required("This field is required"),
  endDate: Yup.date()
    .required("This field is required")
    .min(Yup.ref("startDate"), "End date must be after start date."),
  courseFee: Yup.number()
    .typeError("Invalid fee amount.")
    .positive("Invalid fee amount.")
    .required("This field is required"),
});

const PaymentInformation = ({ onBack, onSubmit, saleData = null }) => {
  const initialValues = Object.fromEntries(
    [...dropdownFields, ...inputFields].map((f) => [f.name, ""])
  );

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const data = [
        {
          head: "Tuition",
          amount: 5000,
          receiptNo: "R123",
          mode: "Cash",
          status: "Paid",
          date: "2025-08-01",
        },
        {
          head: "Admission",
          amount: 2000,
          receiptNo: "R124",
          mode: "Card",
          status: "Pending",
          date: "2025-08-05",
        },
      ];
      setPayments(data);
      setLoading(false);
    }, 500);
  }, []);

  const hasPaidRow = payments.some((p) => p.status === "Paid");

  const handleSubmit = (values) => {
    // Collect 2 steps data as one object
    const confirmationDataObject = {
      studentInformation: {
        admissionNo: values.admissionNo,
        studentName: values.studentName,
        surname: values.surname,
        parentName: values.parentName,
        gender: values.gender,
        applicationFee: values.applicationFee,
        confirmationAmount: values.confirmationAmount,
        firstYearConcession: values.firstYearConcession,
        secondYearConcession: values.secondYearConcession,
        thirdYearConcession: values.thirdYearConcession,
        reasonForConcession: values.reasonForConcession
      },
      paymentInformation: {
        joinYear: values.joinYear,
        stream: values.stream,
        program: values.program,
        examProgram: values.examProgram,
        courseName: values.courseName,
        batchName: values.batchName,
        section: values.section,
        startDate: values.startDate,
        endDate: values.endDate,
        courseFee: values.courseFee,
        paymentTableData: payments
      },
      timestamp: new Date().toISOString(),
      flow: "Confirmation Flow Complete"
    };

    // Combine Sale and Confirmation data
    const completeFlowData = {
      saleData: saleData || {},
      confirmationData: confirmationDataObject,
      timestamp: new Date().toISOString(),
      flow: "Complete Sale to Confirmation Flow"
    };

    console.log(completeFlowData);

    if (onSubmit) {
      onSubmit(completeFlowData);
    } else {
      alert("Confirmation Information Submitted!");
    }
  };

  return (
    <div className={styles.Payment_Information_payment_information}>
      <StudentInfoHeader items={headerItems} />

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, errors, touched, isValid }) => (
          <Form className={styles.Payment_Information_form}>
            <div className={styles.Payment_Information_form_grid}>
              {dropdownFields.map((f) => (
                <div key={f.name}>
                  <Dropdown
                    dropdownname={f.label}
                    name={f.name}
                    value={values[f.name]}
                    onChange={handleChange}
                    results={f.options}
                    searchable={f.searchable || false}
                    dropdownsearch={false}
                    required={f.required || false}
                  />
                  <ErrorMessage
                    name={f.name}
                    component="div"
                    style={{ color: "red", fontSize: "12px" }}
                  />
                </div>
              ))}

              {inputFields.map((f) => (
                <div key={f.name}>
                  <Inputbox
                    label={f.label}
                    type={f.type || "text"}
                    name={f.name}
                    placeholder={f.placeholder}
                    value={values[f.name]}
                    onChange={handleChange}
                    required={f.required || false}
                  />
                  <ErrorMessage
                    name={f.name}
                    component="div"
                    style={{ color: "red", fontSize: "12px" }}
                  />
                </div>
              ))}
            </div>

            <div className={styles.Payment_Information_table_wrapper}>
              <Typography variant="h6" gutterBottom>
              </Typography>
              {loading ? (
                <Typography>Loading payments...</Typography>
              ) : payments.length === 0 ? (
                <Typography color="error">
                  No payments found. Please complete the fee transaction before confirming admission.
                </Typography>
              ) : (
                <Table className={styles.Payment_Information_table}>
                  <TableHead>
                    <TableRow>
                      {[
                        "HEADS",
                        "FEE AMOUNT",
                        "RECEIPT NO",
                        "PAYMENT MODE",
                        "PAYMENT STATUS",
                        "PAYMENT DATE",
                      ].map((h) => (
                        <TableCell key={h}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {payments.map((p, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{p.head}</TableCell>
                        <TableCell>{p.amount}</TableCell>
                        <TableCell>{p.receiptNo}</TableCell>
                        <TableCell>{p.mode}</TableCell>
                        <TableCell>{p.status}</TableCell>
                        <TableCell>{p.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>

            <div className={styles.Payment_Information_submit_wrapper}>
            <Button
            type="submit"
            variant="primary"
            // onClick={handleNext}
            buttonname="Submit"
            righticon={<TrendingUpIcon/>}
         
          >
          </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PaymentInformation;