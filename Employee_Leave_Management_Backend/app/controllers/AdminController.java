package controllers;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.google.inject.Inject;
import models.Employee;
import models.LeavePolicy;
import models.Office;
import play.libs.Json;
import play.mvc.Controller;
import play.mvc.Result;
import services.AuthService;
import services.EmployeeService;
import services.LeavePolicyService;
import services.OfficeService;

import java.util.List;

public class AdminController extends Controller {

    @Inject
    OfficeService officeService;

    @Inject
    LeavePolicyService leavePolicyService;

    @Inject
    EmployeeService employeeService;

    // Create Office
    public Result createOffice() {
        JsonNode json = request().body().asJson();
        String name = json.get("name").asText();
        String location = json.get("location").asText();

        Office office = officeService.createOffice(name, location);
        return ok(Json.toJson(office));
    }

    // Delete Office
    public Result deleteOffice(Long id) {
        officeService.deleteById(id);
        ObjectNode response = Json.newObject();
        response.put("message", "Office deleted");
        return ok(response);
    }

    //getAllOffice
    public Result getAllOffices() {
        List<Office> offices = officeService.findAll();
        return ok(Json.toJson(offices));
    }

    // Create Leave Policy
    public Result createLeavePolicy() {
        JsonNode json = request().body().asJson();
        String name = json.get("name").asText();
        int totalLeaves = json.get("totalLeaves").asInt();
        Long officeId = json.findPath("officeId").asLong();
        if (name == null || name.isEmpty() || officeId == null) {
            return badRequest("Invalid input");
        }

        Office office = officeService.findById(officeId);
        if (office == null) {
            return badRequest("Office not found");
        }
        LeavePolicy policy = leavePolicyService.createLeavePolicy(name, totalLeaves,officeId);
        return ok(Json.toJson(policy));
    }


    // Delete Leave Policy
    public Result deleteLeavePolicy(Long id) {
        leavePolicyService.deleteById(id);
        ObjectNode response = Json.newObject();
        response.put("message", "Leave policy deleted");
        return ok(response);
    }

    public Result getAllLeavePolicies() {
        List<LeavePolicy> policies = leavePolicyService.findAll();
        return ok(Json.toJson(policies));
    }
    @Inject
    AuthService authService;
    // Create Employee
    public Result createEmployee() {
        JsonNode json = request().body().asJson();
        String firstName = json.get("firstName").asText();
        String lastName = json.get("lastName").asText();
        String email = json.get("email").asText();
        String password = json.get("password").asText();
        String roleStr = json.get("role").asText();
        if (authService.isUserExist(email)) {
            return badRequest("User already exists");
        }
        try {
            Employee.Role role = Employee.Role.valueOf(roleStr.toUpperCase());

            String hashedPassword = org.mindrot.jbcrypt.BCrypt.hashpw(password, org.mindrot.jbcrypt.BCrypt.gensalt());
            Employee employee = employeeService.createEmployee(firstName, lastName, email, hashedPassword, role);

            ObjectNode response = Json.newObject();
            response.put("message", "Employee created");
            response.set("employee", Json.toJson(employee));
            return ok(response);
        } catch (IllegalArgumentException e) {
            return badRequest("Invalid role. Allowed values: ADMIN, MANAGER, EMPLOYEE");
        }
    }

    // Delete Employee
    public Result deleteEmployee(Long id) {
        employeeService.deleteById(id);
        ObjectNode response = Json.newObject();
        response.put("message", "Employee deleted");
        return ok(response);
    }

    public Result getAllEmployees() {
        List<Employee> employees = employeeService.findAll();
        return ok(Json.toJson(employees));
    }

    // Assign employee to office
    public Result assignEmployeeToOffice(Long employeeId, Long officeId) {
        employeeService.assignToOffice(employeeId, officeId);
        ObjectNode response = Json.newObject();
        response.put("message", "Employee assigned to office");
        return ok(response);
    }

    // Assign reporting manager
    public Result assignManager(Long employeeId, Long managerId) {
        employeeService.assignManager(employeeId, managerId);
        ObjectNode response = Json.newObject();
        response.put("message", "Manager assigned to employee");
        return ok(response);
    }
}

