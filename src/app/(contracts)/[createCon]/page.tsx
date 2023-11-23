"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Sidebar from "@/components/Sidebar";
import { Col, Row, Form ,Button} from "react-bootstrap";
import Link from "next/link";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css'
import { useState } from "react";
import CreateOrgOffCanvas from "@/app/(organizations)/_components/CreateOrgOffCanvas";

const Page = () => {
    const [associationType, setAssociationType] = useState('')
    const [showCreateOrg , setShowCreateOrg] = useState(false)
    const onNameChange = () => {

    }

    const onChange = (e:any) => {
        // setAssociationType(e.target.value)
        // if(associationType === '+ Create a New Organization'){
        //     setShowCreateOrg(true)
        // }
        setShowCreateOrg(true)
    }

    const handleCloseCreateOrg = () => {
        setShowCreateOrg(!showCreateOrg)
    }

    return (
        <div className="d-flex">
            <Sidebar/>
            <div className="container-fluid px-5 bg-light">
                <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
                <div className="mt-5">
                    <h1 className={`${nunito.className} ${styles.page__title}`}>
                        New Contracts
                    </h1>
                    <span className="">
                        Choose how you would like to add your new contracts.
                    </span>
                </div>
            </div>
            
            <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
                <div className={`mt-5 w-100 ${styles.create_contract_con}`}>
                    <Row>
                        <Col md={2}>
                            <Link href="/contracts" className={`${nunito.className} ${styles.back_btn}`}>
                                <i className="bi bi-arrow-left-short"></i>Back
                            </Link>
                        </Col>
                        <Col md={8}>
                            <h5 className="mt-5">Contract Details</h5>
                            <div className="mt-5">
                                <div>
                                    <Form.Label>Contract Name <span className={`${styles.star_Icon}`}>*</span></Form.Label>
                                    <i className={`bi bi-info-circle ${styles.info}`}></i>
                                    <input
                                        placeholder="Enter Contract Name"
                                        className="form-control"
                                        onChange={onNameChange}
                                        autoFocus
                                    />
                                </div>
                                <Row className="mt-4">
                                    <Col lg={6}>
                                        <Form.Label>Contract Effective Date</Form.Label>
                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                        <DatePicker
                                            // id={name}
                                            //selected={selectedDate}
                                            //onChange={(date: any) => setSelectedDate(date)}
                                            minDate={new Date()}
                                            showYearDropdown
                                            scrollableMonthYearDropdown
                                            placeholderText="MM/DD/YYYY"
                                            className="border rounded"
                                            showIcon
                                            //ref={ref}
                                        />
                                    </Col>
                                    <Col lg={6}> 
                                        <Form.Label>Contract Expiry Date</Form.Label>
                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                        <DatePicker
                                            // id={name}
                                            //selected={selectedDate}
                                            //onChange={(date: any) => setSelectedDate(date)}
                                            minDate={new Date()}
                                            showYearDropdown
                                            scrollableMonthYearDropdown
                                            placeholderText="MM/DD/YYYY"
                                            className="border rounded"
                                            showIcon
                                            //ref={ref}
                                        />
                                    </Col>
                                </Row>

                                <div className="mt-4">
                                    <Form.Label>Assigned To</Form.Label>
                                    <i className={`bi bi-info-circle ${styles.info}`}></i>
                                    <div className={`${styles.input__view}`}>
                                        <Form.Select>
                                            <option>Select Internal Assignee</option>
                                        </Form.Select>
                                    </div>
                                </div>

                                <Row className="mt-4 mb-5">
                                    <Col md={6}>
                                        <Form.Label>Contract Type <span className={`${styles.star_Icon}`}>*</span></Form.Label>
                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                        <div className={`${styles.input__view}`}>
                                            <Form.Select>
                                                <option>Select Contract Type</option>
                                            </Form.Select>
                                        </div>
                                    </Col>
                                    <Col md={6}> 
                                        <Form.Label>Total Value</Form.Label>
                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                        <input
                                            placeholder="Enter Total Value"
                                            className="form-control"
                                            onChange={onNameChange}
                                            autoFocus
                                        />
                                    </Col>
                                </Row>

                                <hr></hr>

                                <h5 className="mt-4">Partner Organization Details</h5>
                                <div className="mt-4">
                                    <div>
                                        <Form.Label>Associated Organization<span className={`${styles.star_Icon}`}>*</span></Form.Label>
                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                        <div className={`${styles.input__view}`}>
                                            <Form.Select onChange={(e) => onChange(e)}>
                                                <option>Select Associated Organization</option>
                                                <option>+ Create a New Organization</option>
                                            </Form.Select>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <Form.Label>Primary Contract Contact</Form.Label>
                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                        <div className={`${styles.input__view}`}>
                                            <Form.Select>
                                                <option>Select Primary Contract Contact</option>
                                            </Form.Select>
                                        </div>

                                        <CreateOrgOffCanvas
                                            show={showCreateOrg}
                                            handleClose={handleCloseCreateOrg}
                                        />
                                    </div>
                                </div>
                            </div>  

                            <div className="mt-5">
                                <Button variant="outline-secondary">Cancel</Button>
                                <Button>Next</Button>
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>

        </div>
    </div>
  );
};

export default Page;
