package services.impl;

import com.avaje.ebean.Ebean;
import com.google.inject.Inject;
import com.smartcoin.db.services.ModelServiceImpl;
import models.Employee;
import models.LeaveBalance;
import models.LeavePolicy;
import models.Office;
import services.EmployeeService;
import services.LeaveBalanceService;
import services.LeavePolicyService;

import java.util.Collections;
import java.util.List;

public class EmployeeServiceImpl extends ModelServiceImpl<Long, Employee> implements EmployeeService {

    @Inject
    private LeavePolicyService leavePolicyService;

    @Inject
    private LeaveBalanceService leaveBalanceService;
    @Override
    public Employee createEmployee(String firstName, String lastName, String email, String hashedPassword, Employee.Role role) {
        Employee employee = new Employee();
        employee.setFirstName(firstName);
        employee.setLastName(lastName);
        employee.setEmail(email);
        employee.setPassword(hashedPassword);
        employee.setRole(role);
        employee.save();
        return employee;
    }

    @Override
    public void assignToOffice(Long employeeId, Long officeId) {
        Employee employee = findById(employeeId);
        Office office = Ebean.find(Office.class, officeId);
        if (employee != null && office != null) {
            employee.setOffice(office);
            employee.save();List<LeavePolicy> policies = leavePolicyService.findByOfficeId(officeId);

            for (LeavePolicy policy : policies) {
                boolean exists = Ebean.find(LeaveBalance.class)
                        .where()
                        .eq("employee.id", employee.getId())
                        .eq("leavePolicy.id", policy.getId())
                        .findRowCount() > 0;

                if (!exists) {
                    LeaveBalance balance = new LeaveBalance();
                    balance.setEmployee(employee);
                    balance.setLeavePolicy(policy);
                    balance.setTotalLeaves(policy.getTotalLeaves());
                    balance.setUsedLeaves(0);
                    balance.getRemainingLeaves();
                    leaveBalanceService.save(balance);
                }
            }
        }
    }

    @Override
    public void assignManager(Long employeeId, Long managerId) {
        Employee employee = findById(employeeId);
        Employee manager = findById(managerId);
        if (employee != null && manager != null) {
            employee.setManager(manager);
            employee.save();
        }
    }
    @Override
    public void deleteById(Long id) {
        Employee employee = findById(id);
        if (employee != null) {
            employee.delete();
        }
    }

    @Override
    public List<Employee> findAll() {
        return getFinder().all();
    }

}