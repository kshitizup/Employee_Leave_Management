package controllers;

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
import services.LeavePolicyService;
import services.LeaveRequestService;

import java.util.List;

public class EmployeeController extends Controller {

    @Inject
    EmployeeService employeeService;

    @Inject
    LeaveBalanceService leaveBalanceService;

    @Inject
    LeavePolicyService leavePolicyService;

    @Inject
    LeaveRequestService leaveRequestService;

    // View profile
    public Result viewProfile(Long id) {
        Employee employee = employeeService.findById(id);
        if (employee == null) {
            return notFound("Employee not found");
        }
        return ok(Json.toJson(employee));
    }



    // View leave balances by employee
    public Result viewLeaveBalances(Long employeeId) {
        List<LeaveBalance> balances = leaveBalanceService.findByEmployeeId(employeeId);
        ArrayNode arrayNode = Json.newArray();
        for (LeaveBalance balance : balances) {
            ObjectNode obj = Json.newObject();
            obj.put("leaveType", balance.getLeavePolicy().getName());
            obj.put("totalLeaves", balance.getTotalLeaves());
            obj.put("usedLeaves", balance.getUsedLeaves());
            obj.put("remainingLeaves", balance.getRemainingLeaves());
            arrayNode.add(obj);
        }
        return ok(arrayNode);
    }



    // View assigned office and manager
    public Result viewAssignments(Long employeeId) {
        Employee employee = employeeService.findById(employeeId);
        if (employee == null) {
            return notFound("Employee not found");
        }
        ObjectNode response = Json.newObject();
        response.put("employeeName", employee.getFirstName() + " " + employee.getLastName());
        if (employee.getOffice() != null) {
            response.put("officeId", employee.getOffice().getId());
        }else {
            response.put("office", "Not assigned");
        }
        if (employee.getOffice() != null) {
            response.put("officeName", employee.getOffice().getName());
        } else {
            response.put("office", "Not assigned");
        }
        if (employee.getManager() != null) {
            response.put("managerId", employee.getManager().getId());
        } else {
            response.put("manager", "Not assigned");
        }
        if (employee.getManager() != null) {
            response.put("managerName", employee.getManager().getFirstName() + " " + employee.getManager().getLastName());
        } else {
            response.put("manager", "Not assigned");
        }
        return ok(response);
    }
    public Result viewLeaveTypes(Long employeeId) {
        Employee employee = employeeService.findById(employeeId);
        if (employee == null || employee.getOffice() == null) {
            return badRequest("Employee or their office not found");
        }

        List<LeavePolicy> policies = LeavePolicy.find.query()
                .where()
                .eq("office.id", employee.getOffice().getId())
                .findList();

        return ok(Json.toJson(policies));
    }


    // Combines leave types and balances
    public Result viewLeaveOptions(Long employeeId) {
        Employee employee = employeeService.findById(employeeId);
        if (employee == null || employee.getOffice() == null) {
            return badRequest("Employee or their office not found");
        }

        List<LeaveBalance> balances = leaveBalanceService.findByEmployeeId(employeeId);
        ArrayNode resultArray = Json.newArray();

        for (LeaveBalance balance : balances) {
            ObjectNode obj = Json.newObject();
            obj.put("leavePolicyId", balance.getLeavePolicy().getId());
            obj.put("leaveType", balance.getLeavePolicy().getName());
            obj.put("totalLeaves", balance.getTotalLeaves());
            obj.put("usedLeaves", balance.getUsedLeaves());
            obj.put("remainingLeaves", balance.getRemainingLeaves());
            resultArray.add(obj);
        }

        return ok(resultArray);
    }

}