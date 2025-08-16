import React, { useState, useEffect } from "react";
import { Alert, Spinner, Button } from "react-bootstrap";
import {
  getLeadById,
  getStageHistory,
  updateLead,
  deleteLead,
} from "../Hook/leadHooks";
import LeadDetailsCard from "./components/LeadDetailsCard";
import StageHistoryModal from "./components/StageHistoryModal";
import EditLeadModal from "./components/EditLeadModal";
import { useParams } from "react-router-dom";

const AboutLead = () => {
  const {leadId} = useParams();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showEditModal, setShowEditModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const [stageHistory, setStageHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);
  console.log("Id at About before useEff", leadId);

  useEffect(() => {
    const fetchLeadDetails = async () => {
      try {
        setLoading(true);
        const response = await getLeadById(leadId);
        if (response?.lead) {
          setLead(response.lead);
        } else {
          setError("Failed to fetch lead details.");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching lead details.");
      } finally {
        setLoading(false);
      }
    };

    fetchLeadDetails();
  }, [leadId]);

  const fetchStageHistory = async () => {
    try {
      setHistoryLoading(true);
      setHistoryError("");

      const response = await getStageHistory();

      // Log for debugging
      console.log(response?.data?.stageHistory, "stagehistory pt2");

      // Correctly set stage history using the path from response
      setStageHistory(response?.data?.stageHistory || []);

      // Show the history modal
      setShowHistoryModal(true);
    } catch (err) {
      console.error(
        "Error fetching stage history:",
        err.response?.data?.message || err.message
      );
      setHistoryError(
        err.response?.data?.message || "Failed to fetch stage history."
      );
    } finally {
      setHistoryLoading(false);
    }
  };
  //changed stage history to properly fetch data

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;

    try {
      setDeleteLoading(true);
      await deleteLead(leadId); // API call to delete the lead
      alert("Lead deleted successfully.");
      setLead(null); // Clear the lead details from state
    } catch (err) {
      console.error("Error deleting lead:", err);
      alert(err.response?.data?.message || "Failed to delete lead.");
    } finally {
      setDeleteLoading(false);
    }
  };
  if (loading) {
    return (
      <div className="text-center">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }
  console.log("leadId at About", leadId);

  return (
    <div className="about-lead">
      <h3>About Lead</h3>
      {lead ? (
        <>
          <LeadDetailsCard lead={lead} onEdit={() => setShowEditModal(true)} />
          <Button variant="info" onClick={fetchStageHistory}>
            View Stage History
          </Button>
          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={deleteLoading}
            className="ms-2"
          >
            {deleteLoading ? "Deleting..." : "Delete Lead"}
          </Button>
        </>
      ) : (
        <Alert variant="info">No lead details available.</Alert>
      )}
      <EditLeadModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={(updatedLead) => {
          // Update lead details in state after editing
          setLead(updatedLead);
          console.log("Updated Lead:", updatedLead);
        }}
        initialLeadData={lead} // Pass the current lead data as `initialLeadData`
        updateLead={updateLead} // Correct update function
      />

      <StageHistoryModal
        show={showHistoryModal}
        onClose={() => setShowHistoryModal(false)}
        stageHistory={stageHistory} // This will now be correctly set
        loading={historyLoading}
        error={historyError}
      />
    </div>
  );
};

export default AboutLead;
