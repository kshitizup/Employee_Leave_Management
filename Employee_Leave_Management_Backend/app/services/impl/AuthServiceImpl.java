package services.impl;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;
import com.avaje.ebean.Ebean;
import com.smartcoin.db.services.ModelServiceImpl;
import models.Employee;
import org.mindrot.jbcrypt.BCrypt;
import services.AuthService;

import java.util.Date;
import java.util.List;

public class AuthServiceImpl extends ModelServiceImpl<Long, Employee> implements AuthService {
    private static final String SECRET_KEY = "your_secret_key"; // Replace with real secret
    private static final long EXPIRATION_TIME = 86400000; // 24 hours

    @Override
    public String generateToken(String email) {
        long currentTime = System.currentTimeMillis();
        return JWT.create()
                .withSubject(email)
                .withExpiresAt(new Date(currentTime + EXPIRATION_TIME))
                .withClaim("lastActivity", currentTime)  // Add last activity timestamp
                .sign(Algorithm.HMAC256(SECRET_KEY));
    }


    @Override
    public String verifyToken(String token) {
        try {
            JWTVerifier verifier = JWT.require(Algorithm.HMAC256(SECRET_KEY)).build();
            DecodedJWT jwt = verifier.verify(token);

            // Get the last activity timestamp
            long lastActivity = jwt.getClaim("lastActivity").asLong();
            long currentTime = System.currentTimeMillis();

            // If the session is older than 15 minutes (900000 ms), invalidate it
            if (currentTime - lastActivity > 120000) {
                return null; // Token expired, session timed out
            }

            // Update last activity timestamp in the token
            return jwt.getSubject();
        } catch (JWTVerificationException e) {
            return null;
        }
    }


    @Override
    public boolean isUserExist(String email) {
        return Ebean.find(Employee.class).where().eq("email", email).findRowCount() > 0;
    }

    @Override
    public Employee createUser(String firstName, String lastName, String email, String hashedPassword, Employee.Role role, boolean isFirstLogin) {
        Employee user = new Employee();
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setEmail(email);
        user.setPassword(hashedPassword);
        user.setRole(role);
        user.setFirstLogin(isFirstLogin);
        user.save();
        return user;
    }

    @Override
    public Employee authenticateUser(String email, String password) {
        Employee user = findUserByEmail(email);
        if (user != null && BCrypt.checkpw(password, user.getPassword())) {
            return user;
        }
        return null;
    }

    @Override
    public Employee findUserByEmail(String email) {
        List<Employee> users = findByField("email", email);
        return users.isEmpty() ? null : users.get(0);
    }

    @Override
    public List<Employee> findAllUsers() {
        return getFinder().all();
    }
    @Override
    public Employee updateUser(Employee user) {
        user.update();
        return user;
    }
}
