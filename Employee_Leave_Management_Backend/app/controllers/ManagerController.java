package controllers;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.google.inject.Inject;
import models.LeaveRequest;
import play.libs.Json;
import play.mvc.Controller;
import play.mvc.Result;
import services.LeaveRequestService;

import java.util.List;

public class ManagerController extends Controller {

    @Inject
    LeaveRequestService leaveRequestService;

    // View pending leave requests from reportees
    public Result viewPendingRequests(Long managerId) {
        List<LeaveRequest> requests = leaveRequestService.getPendingRequestsForManager(managerId);
        return ok(Json.toJson(requests));
    }

    // Approve or Reject request
    public Result decideOnRequest(Long requestId) {
        JsonNode json = request().body().asJson();
        boolean approve = json.get("approve").asBoolean();
        String comment = json.has("comment") ? json.get("comment").asText() : "";
        Long managerId = json.get("managerId").asLong();

        LeaveRequest updated = leaveRequestService.approveOrRejectRequest(requestId, approve, comment, managerId);
        if (updated == null) return badRequest("Invalid or already handled request");

        return ok(Json.toJson(updated));
    }

    // View decision history
    public Result viewHandledRequests(Long managerId) {
        List<LeaveRequest> handled = leaveRequestService.getHandledRequestsByManager(managerId);
        return ok(Json.toJson(handled));
    }
}

