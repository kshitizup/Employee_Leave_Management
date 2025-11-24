package services.impl;

import com.smartcoin.db.services.ModelServiceImpl;
import models.*;
import services.OfficeService;

import java.util.List;

public class OfficeServiceImpl extends ModelServiceImpl<Long, Office> implements OfficeService {

    @Override
    public Office createOffice(String name, String location) {
        Office office = new Office();
        office.setName(name);
        office.setLocation(location);
        office.save();
        return office;
    }

    @Override
    public void deleteById(Long id) {
        Office office = findById(id);
        if (office != null) {
            // Find employees of the office
            List<Employee> employees = Employee.find.query()
                    .where()
                    .eq("office.id", id)
                    .findList();

            for (Employee employee : employees) {
                // Delete leave balances
                List<LeaveBalance> balances = LeaveBalance.find.query()
                        .where()
                        .eq("employee.id", employee.getId())
                        .findList();
                for (LeaveBalance balance : balances) {
                    balance.delete();
                }

                // Optional: delete leave requests if needed
                List<LeaveRequest> requests = LeaveRequest.find.query()
                        .where()
                        .eq("employee.id", employee.getId())
                        .findList();
                for (LeaveRequest request : requests) {
                    request.delete();
                }

                // Delete the employee
                employee.delete();
            }

            List<LeavePolicy> policies = LeavePolicy.find.query()
                    .where()
                    .eq("office.id", office.getId())
                    .findList();
            for (LeavePolicy policy : policies) {
                policy.delete();
            }
            // Finally, delete the office
            office.delete();
        }
    }

    @Override
    public List<Office> findAll() {
        return getFinder().all();
    }
}
