package controllers;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.google.inject.Inject;
import models.Employee;
import models.LeaveBalance;
import models.LeavePolicy;
import models.LeaveRequest;
import play.libs.Json;
import play.mvc.Controller;
import play.mvc.Result;
import services.EmployeeService;
import services.LeaveBalanceService;
import services.LeaveRequestService;

import java.time.LocalDate;
import java.util.List;

public class LeaveRequestController extends Controller {

    @Inject
    LeaveRequestService leaveRequestService;

    @Inject
    EmployeeService employeeService;

    @Inject
    LeaveBalanceService leaveBalanceService;

    // 1. Apply for leave
    public Result applyForLeave() {
        JsonNode requestJson = request().body().asJson();
        Long employeeId = requestJson.get("employeeId").asLong();
        Long leavePolicyId = requestJson.get("leavePolicyId").asLong();
        String fromDate = requestJson.get("fromDate").asText();
        String toDate = requestJson.get("toDate").asText();
        String reason = requestJson.get("reason").asText();

        Employee employee = employeeService.findById(employeeId);
        if (employee == null) {
            return badRequest("Employee not found");
        }

        LeavePolicy policy = LeavePolicy.find.byId(leavePolicyId);
        if (policy == null || !policy.getOffice().getId().equals(employee.getOffice().getId())) {
            return badRequest("Invalid leave policy for employee's office");
        }

        LeaveBalance balance = LeaveBalance.find.query()
                .where()
                .eq("employee.id", employeeId)
                .eq("leavePolicy.id", leavePolicyId)
                .findUnique();

        if (balance == null) {
            return badRequest("Leave balance not found");
        }

        long numberOfDays = LocalDate.parse(toDate).toEpochDay() - LocalDate.parse(fromDate).toEpochDay() + 1;
        if (balance.getRemainingLeaves() < numberOfDays) {
            return badRequest("Not enough leave balance");
        }

        LeaveRequest leaveRequest = new LeaveRequest();
        leaveRequest.setEmployee(employee);
        leaveRequest.setLeavePolicy(policy);
        leaveRequest.setFromDate(LocalDate.parse(fromDate));
        leaveRequest.setToDate(LocalDate.parse(toDate));
        leaveRequest.setReason(reason);
        leaveRequest.setStatus(LeaveRequest.Status.PENDING);
        leaveRequest.save();
        return ok(Json.toJson(leaveRequest));
    }

    // 2. View status of leave request
    public Result viewLeaveRequests(Long employeeId) {
        List<LeaveRequest> requests = leaveRequestService.getLeaveRequestsByEmployee(employeeId);
        ArrayNode array = Json.newArray();

        for (LeaveRequest req : requests) {
            ObjectNode obj = Json.newObject();
            obj.put("leavePolicy", req.getLeavePolicy().getName());
            obj.put("fromDate", req.getFromDate().toString());
            obj.put("toDate", req.getToDate().toString());
            obj.put("reason", req.getReason());
            obj.put("status", req.getStatus().toString());
            obj.put("managerComment", req.getManagerComment() != null ? req.getManagerComment() : "");
            array.add(obj);
        }

        return ok(array);
    }

}

