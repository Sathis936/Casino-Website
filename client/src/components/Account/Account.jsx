import React, { useState } from "react";
import {
  Tabs,
  Tab,
  Card,
  Row,
  Col,
  Button,
  Form,
  InputGroup,
} from "react-bootstrap";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { BsBank } from "react-icons/bs";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Account.css";

export default function Account() {
  const [user, setUser] = useState({
    id: "5071005",
    fullName: "Rakesh R",
    username: "rakeshr",
    email: "rakeshr@gmail.com",
    mobile: "8610180899",
    gender: "",
  });

  const [activeKey, setActiveKey] = useState("profile");
  const [showPwdForm, setShowPwdForm] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [seeOld, setSeeOld] = useState(false);
  const [seeNew, setSeeNew] = useState(false);
  const [seeConfirm, setSeeConfirm] = useState(false);

  // Handle profile form submit
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    // For now just exit edit mode (later save to backend)
    setEditMode(false);
  };

  return (
    <section className="account-wrap py-4">
      <div className="account-inner">
        <Tabs
          activeKey={activeKey}
          onSelect={(k) => setActiveKey(k || "profile")}
          className="account-tabs mb-3"
        >
          <Tab eventKey="profile" title="User Profile">
            <Card className="pane p-3">
              {!showPwdForm && !editMode && (
                <>
                  <Row className="g-3">
                    <Col sm={12}>
                      <dl className="details">
                        <div className="row-line">
                          <dt>ID</dt>
                          <dd>{user.id}</dd>
                        </div>
                        <div className="row-line">
                          <dt>Full Name</dt>
                          <dd className="emph">{user.fullName}</dd>
                        </div>
                        <div className="row-line">
                          <dt>Username</dt>
                          <dd>{user.username}</dd>
                        </div>
                        <div className="row-line">
                          <dt>Email</dt>
                          <dd>{user.email}</dd>
                        </div>
                        <div className="row-line">
                          <dt>Mobile</dt>
                          <dd>{user.mobile}</dd>
                        </div>
                        <div className="row-line">
                          <dt>Gender</dt>
                          <dd>{user.gender || "-"}</dd>
                        </div>
                      </dl>
                    </Col>
                  </Row>

                  <div className="d-flex gap-3 mt-3">
                    <Button
                      type="button"
                      variant="success"
                      className="fw-bold rounded-pill px-4"
                      onClick={() => setShowPwdForm(true)}
                    >
                      CHANGE PASSWORD
                    </Button>
                    <Button
                      type="button"
                      variant="outline-success"
                      className="rounded-pill px-4"
                      onClick={() => setEditMode(true)}
                    >
                      EDIT PROFILE
                    </Button>
                  </div>
                </>
              )}

              {editMode && (
                <Form onSubmit={handleProfileUpdate} className="mt-2">
                  <Form.Group className="mb-3 text-start">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      value={user.fullName}
                      onChange={(e) =>
                        setUser({ ...user, fullName: e.target.value })
                      }
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3 text-start">
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                      type="text"
                      value={user.username}
                      onChange={(e) =>
                        setUser({ ...user, username: e.target.value })
                      }
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3 text-start">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      value={user.email}
                      onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                      }
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3 text-start">
                    <Form.Label>Mobile</Form.Label>
                    <Form.Control
                      type="text"
                      value={user.mobile}
                      onChange={(e) =>
                        setUser({ ...user, mobile: e.target.value })
                      }
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3 text-start">
                    <Form.Label>Gender</Form.Label>
                    <div className="d-flex gap-3 mt-1">
                      <Form.Check
                        type="radio"
                        label="Male"
                        name="gender"
                        value="Male"
                        checked={user.gender === "Male"}
                        onChange={(e) =>
                          setUser({ ...user, gender: e.target.value })
                        }
                      />
                      <Form.Check
                        type="radio"
                        label="Female"
                        name="gender"
                        value="Female"
                        checked={user.gender === "Female"}
                        onChange={(e) =>
                          setUser({ ...user, gender: e.target.value })
                        }
                      />
                      <Form.Check
                        type="radio"
                        label="Other"
                        name="gender"
                        value="Other"
                        checked={user.gender === "Other"}
                        onChange={(e) =>
                          setUser({ ...user, gender: e.target.value })
                        }
                      />
                    </div>
                  </Form.Group>

                  <div className="d-flex gap-3">
                    <Button
                      type="submit"
                      variant="success"
                      className="fw-bold rounded-pill px-4"
                    >
                      SAVE CHANGES
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      className="rounded-pill px-4"
                      onClick={() => setEditMode(false)}
                    >
                      CANCEL
                    </Button>
                  </div>
                </Form>
              )}

              {showPwdForm && (
                <Form className="mt-2">
                  <Form.Group className="mb-3 text-start">
                    <Form.Label>Old Password</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={seeOld ? "text" : "password"}
                        placeholder="Enter old password"
                      />
                      <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => setSeeOld((v) => !v)}
                        tabIndex={-1}
                      >
                        {seeOld ? <FiEyeOff /> : <FiEye />}
                      </Button>
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3 text-start">
                    <Form.Label>New Password</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={seeNew ? "text" : "password"}
                        placeholder="Enter new password"
                      />
                      <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => setSeeNew((v) => !v)}
                        tabIndex={-1}
                      >
                        {seeNew ? <FiEyeOff /> : <FiEye />}
                      </Button>
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-3 text-start">
                    <Form.Label>Confirm Password</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={seeConfirm ? "text" : "password"}
                        placeholder="Re-enter new password"
                      />
                      <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => setSeeConfirm((v) => !v)}
                        tabIndex={-1}
                      >
                        {seeConfirm ? <FiEyeOff /> : <FiEye />}
                      </Button>
                    </InputGroup>
                  </Form.Group>

                  <div className="d-flex gap-3">
                    <Button
                      type="button"
                      variant="success"
                      className="fw-bold rounded-pill px-4"
                    >
                      UPDATE PASSWORD
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      className="rounded-pill px-4"
                      onClick={() => setShowPwdForm(false)}
                    >
                      CANCEL
                    </Button>
                  </div>
                </Form>
              )}
            </Card>
          </Tab>

          {/* ---------------- BANK TAB ---------------- */}
          <Tab eventKey="bank" title="Bank Account">
            <Card className="pane p-3">
              <div className="d-flex justify-content-center mb-4">
                <Button
                  type="button"
                  variant="success"
                  className="fw-bold rounded-pill px-4"
                >
                  Add New Account
                </Button>
              </div>
              <div className="empty-state text-center text-muted">
                <BsBank className="bank-ico mb-2" size={40} />
                <p className="m-0">No Bank Account</p>
              </div>
            </Card>
          </Tab>
        </Tabs>
      </div>
    </section>
  );
}