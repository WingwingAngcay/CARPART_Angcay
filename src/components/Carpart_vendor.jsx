import React from 'react';
import {Breadcrumb, Row, Col, Button} from 'react-bootstrap';
import Carpart_vendor from "./Carpart_vendor";
import Carpart_vendor from "..components/Carpart_vendor";
import axios from "asios";

const Carpart_vendor = () => {
    const [ show, setShow] = usesState(false);
    //1. state for the Activity_Type
    const listOfActivity_Type
    //2. Api call to the back
}    

return (
    <div className = "mx-3 my-3">
        <Breadcrumb>
         <Breadcrumb.Item href ="#">Home</Breadcrumb.Item>
         <Breadcrumb.Item href ="#">activity_vendor</Breadcrumb.Item>
        </Breadcrumb>
    {/* Title of the page */}   
    <div className ="mb=4">
        <h3>list of the activity vendor</h3>
        </div>

    {/* Add Button */}
    <Row>
        <Col>
          <Button variant = "primary">Add activity vendor</Button>
        </Col>
    </Row>
     
    {/* activity vendor table*/}
    <activity_vendor table />
    </div>
    
) 
export default activity_vendor;   
