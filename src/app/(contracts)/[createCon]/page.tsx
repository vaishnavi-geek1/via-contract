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
import { useRouter } from "next/navigation";

const Page = () => {
    const router = useRouter();
    const [showCreateOrg , setShowCreateOrg] = useState(false)
    const onNameChange = () => {
        // debugger
    }

    const onChangeDate = (argue:any) => {

    }

    const onChange = (e:any) => {
        setShowCreateOrg(true)
    }

    const handleCloseCreateOrg = () => {
        setShowCreateOrg(!showCreateOrg)
    }

    const onBackClick = () => {
        router.push('/contracts')
    }

    return (
        <div className="d-flex">
            <Sidebar/>
            <div className="container-fluid px-5 bg-light">
                <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
                <div className="mt-5">
                    <h1 className={`${nunito.className} ${styles.page__title}`}>
                        New Contract
                    </h1>
                    <span className="">
                        Enter the required information below to create a contract..
                    </span>
                </div>
            </div>
            
            <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
                <div className={`mt-5 w-100 ${styles.create_contract_con}`}>
                    <div className="d-xl-flex d-lg-flex d-sm-flex">
                        <div className="d-flex">
                            <div className={`${styles.count} ${styles.activeCount}`}>1</div>
                            <span>Contract Information </span>
                        </div> 
                        <div className={`${styles.stepperBar}`}>_____________________</div>
                        <div className="d-flex">
                            <div className={`${styles.count}`}>2</div>
                            <span>Contract Documents </span>
                        </div>   
                    </div>
                    <hr></hr>
                    <Row>
                        <Col md={2}>
                            <Button variant="outline-secondary" onClick={onBackClick}>
                                <i className="bi bi-arrow-left-short"></i>Back
                            </Button>  
                        </Col>
                        <Col md={8}>
                            <h5 className="mt-5">Contract Details</h5>
                            <div className="mt-4">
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
                                        <div className={`${styles.contractDropdown}`}>
                                            <DatePicker
                                                // id={name}
                                                //selected={selectedDate}
                                                onChange={(date: any) => onChangeDate(date)}
                                                minDate={new Date()}
                                                showYearDropdown
                                                scrollableMonthYearDropdown
                                                placeholderText="MM/DD/YYYY"
                                                className="border rounded"
                                                showIcon
                                                //ref={ref}
                                            />
                                        </div>
                                    </Col>
                                    <Col lg={6}> 
                                        <Form.Label>Contract Expiry Date</Form.Label>
                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                        <div className={`${styles.contractDropdown}`}>
                                            <DatePicker
                                                // id={name}
                                                //selected={selectedDate}
                                                onChange={(date: any) => onChangeDate(date)}
                                                minDate={new Date()}
                                                showYearDropdown
                                                scrollableMonthYearDropdown
                                                placeholderText="MM/DD/YYYY"
                                                className="border rounded"
                                                showIcon
                                                //ref={ref}
                                            />
                                        </div>
                                    </Col>
                                </Row>

                                <div className="mt-4">
                                    <Form.Label>Assigned To<span className={`${styles.star_Icon}`}>*</span></Form.Label>
                                    <i className={`bi bi-info-circle ${styles.info}`}></i>
                                    <div className={`${styles.input__view}`}>
                                        <Form.Select>
                                            <option>Select Internal Assignee</option>
                                        </Form.Select>
                                    </div>
                                </div>

                                <Row className="mt-4 mb-4">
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

                                <h5 className="mt-3">Partner Organization Details</h5>
                                <div className="mt-4">
                                    <div>
                                        <Form.Label>Associated Partner Organization<span className={`${styles.star_Icon}`}>*</span></Form.Label>
                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                        <div className={`${styles.input__view}`}>
                                            <Form.Select onChange={(e) => onChange(e)}>
                                                <option>Select Associated Organization</option>
                                                <option>+ Create a New Organization</option>
                                            </Form.Select>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <Form.Label>Contract Primary Contact</Form.Label>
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
