"use client";

import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import Sidebar from "@/components/Sidebar";
import { Col, Row, Form ,Button} from "react-bootstrap";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css'
import { useState } from "react";
import CreateOrgOffCanvas from "@/app/(organizations)/_components/CreateOrgOffCanvas";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import SingleChoice from "@/components/SingleChoice";
import FilesUpload from "@/components/FilesUpload";
import TooltipOverlay from "@/components/common/TooltipOverlay";

const Page = () => {
    const router = useRouter();
    const [showCreateOrg , setShowCreateOrg] = useState(false)
    const [expiryDate, setExpiryDate] = useState(null)
    const [effectiveDate, setEffectiveDate] = useState(null)
    const [contractType, setContractType] = useState(null)
    const [trackBalance, setTrackBalance] = useState('yes');
    const [trackTime, setTrackTime] = useState('yes');
    const [activeStep, setActiveStep] = useState(1)
    const onNameChange = () => {
        // debugger
    }

    const onChangeEffective = (date:any) => {
        setEffectiveDate(date)
    }

    const onChangeExpiry = (date:any) => {
        setExpiryDate(date)
    }

    const onChangeAssociate = (e:any) => {
        setShowCreateOrg(true)
    }

    const onChangeContractType = (e:any) => {
        setContractType(e.target.value)
    }

    const handleCloseCreateOrg = () => {
        setShowCreateOrg(!showCreateOrg)
    }

    const onBackClick = () => {
        if(activeStep <= 1){
            router.push('/contracts')
        }
        setActiveStep(activeStep-1)
    }

    const handleOptionChange = (e:any,type:string) =>{
        if(type === 'balance'){
            setTrackBalance(e.target.value);
        }
        if(type === 'time'){
            setTrackTime(e.target.value);
        }
    }

    const onClickNext = () => {
        setActiveStep(activeStep+1)
    }

    return (
        <div className="d-flex">
            <Sidebar/>
            <div className="container-fluid px-4 bg-light">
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
                            {activeStep === 1 ? 
                                <div className={`${styles.count} ${styles.activeCount}`}>1</div>
                                :
                                activeStep === 2 && <div className={`${styles.count} ${styles.succesCount}`}><i className='bi bi-check'></i></div>
                            }
                            <span>Contract Information </span>
                        </div> 
                        <div className={`${styles.stepperBar}`}>_____________________</div>
                        <div className="d-flex">
                            <div className={activeStep === 2 ? `${styles.count} ${styles.activeCount}` : `${styles.count}`}>2</div>
                            <span>Contract Documents </span>
                        </div>   
                    </div>
                    <hr></hr>
                    
                    <Row>
                        <Col lg={10} className="mx-auto">
                            <Button variant="outline-secondary" onClick={onBackClick} className="mt-3 mx-4">
                                <i className="bi bi-arrow-left-short"></i>Back
                            </Button>  

                            {activeStep === 1 ?
                                <>
                                    <h5 className="mt-5 mx-4 mb-0">Contract Details</h5>
                                    <div className="mt-3 mx-4">
                                        <div>
                                            <Form.Label className="d-flex">Contract Name 
                                                <span className={`${styles.star_Icon}`}>*</span>
                                                <TooltipOverlay content="Enter the contract name" />
                                            </Form.Label>
                                              
                                            <input
                                                placeholder="Enter Contract Name"
                                                className="form-control"
                                                onChange={onNameChange}
                                                autoFocus
                                            />
                                        </div>
                                        <Row className="mt-4">
                                            <Col lg={6}>
                                                <Form.Label className="d-flex">Contract Effective Date
                                                    <TooltipOverlay content="Enter the contract effective date" />
                                                </Form.Label>
                                                <div className={`${styles.contractDropdown}`}>
                                                    <DatePicker
                                                        // id={name}
                                                        selected={effectiveDate}
                                                        onChange={(date: any) => onChangeEffective(date)}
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
                                                <Form.Label className="d-flex">
                                                    Contract Expiry Date
                                                    <TooltipOverlay content="Enter the contract expiry date" />
                                                </Form.Label>
                                                <div className={`${styles.contractDropdown}`}>
                                                    <DatePicker
                                                        // id={name}
                                                        selected={expiryDate}
                                                        onChange={(date: any) => onChangeExpiry(date)}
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
                                            <Form.Label className="d-flex">Assigned To
                                                <span className={`${styles.star_Icon}`}>*</span>
                                                <TooltipOverlay content="Enter the contract assigned to" />
                                            </Form.Label>
                                            
                                            <Form.Select>
                                                <option>Select Internal Assignee</option>
                                            </Form.Select>
                                        </div>

                                        <Row className="mt-4 mb-4">
                                            <Col md={6}>
                                                <Form.Label className="d-flex">
                                                    Contract Type <span className={`${styles.star_Icon}`}>*</span>
                                                    <TooltipOverlay content="Enter the contract type" />
                                                </Form.Label>
                                                <Form.Select onChange={(e) => onChangeContractType(e)}>
                                                    <option>Select Contract Type</option>
                                                    <option>Exchanges</option>
                                                </Form.Select>
                                            </Col>
                                            <Col md={6}> 
                                                <Form.Label className="d-flex">Total Value
                                                    <TooltipOverlay content="Enter the contract total value" />
                                                </Form.Label>
                                                <div className={`${styles.input__view}`}>
                                                    <input
                                                        placeholder="Enter Total Value"
                                                        className="form-control"
                                                        onChange={onNameChange}
                                                    />
                                                </div>  
                                            </Col>
                                        </Row>

                                        {contractType === 'Exchanges' &&
                                            <div className="container-fluid px-4 py-4 border rounded">
                                                <Row className="mx-auto">
                                                    <Col md={1} className="px-0">
                                                        <Image src="/track-balance.png" fill alt="avatar" className={`${styles.balanceImg}`}/>
                                                    </Col>

                                                    <Col md={10} className="px-0">
                                                        <h6 className={`${open_sans.className}`}>Track Balances</h6>
                                                        <p className={`${open_sans.className}`}>Tracking balances will enable you to associate this contract to programs or terms and automatically pull student counts from Via Global or Via Inbound. You can change this later.</p>
                                                        <Form.Group className={`mb-3 d-flex ${styles.contractRadio} gap-4`} 
                                                            onChange={(e:any) => handleOptionChange(e,'balance')}>
                                                            <Form.Check id="yes" type="radio" label="Yes" 
                                                                value="yes" 
                                                                checked={trackBalance === 'yes'}
                                                            />
                                                            <Form.Check id="no" type="radio" label="No" 
                                                                value="no" 
                                                                checked={trackBalance === 'no'}
                                                            />
                                                        </Form.Group>

                                                        {trackBalance === 'yes' &&
                                                            <>
                                                                <Row className="mt-4 mb-4">
                                                                    <Col md={4}>
                                                                        <Form.Label>Incoming Balance</Form.Label>
                                                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                                                        <div className={`${styles.input__view}`}>
                                                                            <input
                                                                                placeholder="3"
                                                                                className="form-control"
                                                                                onChange={onNameChange}
                                                                                autoFocus
                                                                            />
                                                                        </div>  
                                                                    </Col>
                                                                    <Col md={4}> 
                                                                        <Form.Label>Outgoing Balance</Form.Label>
                                                                        <i className={`bi bi-info-circle ${styles.info}`}></i>
                                                                        <div className={`${styles.input__view}`}>
                                                                            <input
                                                                                placeholder="3"
                                                                                className="form-control"
                                                                                onChange={onNameChange}
                                                                                autoFocus
                                                                            />
                                                                        </div>  
                                                                    </Col>
                                                                </Row>

                                                                <h6 className={`${open_sans.className}`}>Track By</h6>
                                                                <p className={`${open_sans.className}`}>Choose how you would like to keep track of your exchange balances. If selecting by year, balances will reset 1 year after the contract’s effective date. You will still be able to report on historic data. You can change this later.</p>
                                                                <Form.Group className={`mb-3 d-flex ${styles.contractRadio} gap-4`} 
                                                                    onChange={(e:any) => handleOptionChange(e,'time')}>
                                                                    <Form.Check id="alltime" type="radio" label="All Time" 
                                                                        value="yes" 
                                                                        checked={trackTime === 'yes'}
                                                                    />
                                                                    <Form.Check id="yearly" type="radio" label="Yearly" 
                                                                        value="no" 
                                                                        checked={trackTime === 'no'}
                                                                    />
                                                                </Form.Group>
                                                            </>
                                                        }
                                                    </Col>
                                                </Row>
                                            </div>
                                        }

                                        <hr></hr>

                                        <h5 className="mt-3">Partner Organization Details</h5>
                                        <div className="mt-3">
                                            <div>
                                                <Form.Label className="d-flex">Associated Partner Organization<span className={`${styles.star_Icon}`}>*</span>
                                                <TooltipOverlay content="Enter the contract partner organization" />
                                                </Form.Label>
                                                <div className={`${styles.input__view}`}>
                                                    <Form.Select onChange={(e) => onChangeAssociate(e)}>
                                                        <option>Select Associated Organization</option>
                                                        <option>+ Create a New Organization</option>
                                                    </Form.Select>
                                                </div>
                                            </div>

                                            <div className="mt-4">
                                                <Form.Label className="d-flex">Contract Primary Contact
                                                <TooltipOverlay content="Enter the contract primary contact" />
                                                </Form.Label>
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
                                </>
                            :
                            
                                <Col lg={9} className="mx-auto">
                                    <h5 className="mt-5 mb-2">Upload Contract Documents</h5>
                                    <p className={`${nunito.className} mb-0`}>
                                        Select your contract documents and upload, or select ‘Next’ to skip and add later.
                                    </p>
                                    <div className="my-4">
                                        <FilesUpload />
                                    </div>
                                </Col>
                            }

                            <div className="mt-5 d-flex justify-content-end gap-4">
                                <Button variant="outline-secondary">Cancel</Button>
                                <Button onClick={onClickNext}>Next <i className="bi bi-arrow-right-short"></i></Button>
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
