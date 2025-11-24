package services;

import com.google.inject.ImplementedBy;
import com.smartcoin.db.services.ModelService;
import models.Employee;
import services.impl.AuthServiceImpl;

import java.util.List;

@ImplementedBy(AuthServiceImpl.class)
public interface AuthService extends ModelService<Long, Employee> {
    String generateToken(String email);
    String verifyToken(String token);
    boolean isUserExist(String email);
    Employee createUser(String firstName, String lastName, String email, String hashedPassword, Employee.Role role, boolean isFirstLogin);
    Employee authenticateUser(String email, String hashedPassword);
    Employee findUserByEmail(String email);
    Employee updateUser(Employee user);
    List<Employee> findAllUsers();
}

