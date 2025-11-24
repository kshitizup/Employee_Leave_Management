package services;

import com.google.inject.ImplementedBy;
import com.smartcoin.db.services.ModelService;
import models.Employee;
import services.impl.EmployeeServiceImpl;

import java.util.List;

@ImplementedBy(EmployeeServiceImpl.class)
public interface EmployeeService extends ModelService<Long, Employee> {
    Employee createEmployee(String firstName, String lastName, String email, String hashedPassword, Employee.Role role);
    void assignToOffice(Long employeeId, Long officeId);
    void assignManager(Long employeeId, Long managerId);
    void deleteById(Long id);
    List<Employee> findAll();
}