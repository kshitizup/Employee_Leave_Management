package controllers;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.google.inject.Inject;
import models.Employee;
import org.mindrot.jbcrypt.BCrypt;
import play.Configuration;
import play.libs.Json;
import play.mvc.*;
import services.AuthService;

import com.smartcoin.utils.JsonUtil;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.google.inject.Inject;
import org.mindrot.jbcrypt.BCrypt;
import play.Configuration;
import play.libs.Json;
import play.mvc.*;
import java.text.SimpleDateFormat;
import java.util.List;
import java.util.stream.Collectors;

public class AuthController extends Controller {

    @Inject
    AuthService authService;

    public Result signUp() {
        JsonNode json = request().body().asJson();
        if (json == null) return badRequest("Invalid JSON data");

        try {
            String firstName = json.get("firstName").asText();
            String lastName = json.get("lastName").asText();
            String email = json.get("email").asText();
            String password = json.get("password").asText();
            String roleStr = json.get("role").asText().toUpperCase();

            Employee.Role role;
            try {
                role = Employee.Role.valueOf(roleStr);
            } catch (IllegalArgumentException e) {
                return badRequest("Invalid role provided");
            }

            String hashedPassword = BCrypt.hashpw(password, BCrypt.gensalt());

            if (authService.isUserExist(email)) {
                return badRequest("User already exists");
            }

            boolean isFirstLogin = !role.equals(Employee.Role.ADMIN);

            Employee user = authService.createUser(firstName, lastName, email, hashedPassword, role, isFirstLogin);
            String token = authService.generateToken(email);

            ObjectNode response = Json.newObject();
            response.put("message", "Sign up successful");
            response.put("token", token);
            response.set("user", createEmployeeJson(user));
            return ok(response);

        } catch (Exception e) {
            return internalServerError("Error occurred during sign up: " + e.getMessage());
        }
    }

    public Result login() {
        JsonNode json = request().body().asJson();
        if (json == null) return badRequest("Invalid JSON data");

        try {
            String email = json.get("email").asText();
            String password = json.get("password").asText();

            Employee user = authService.authenticateUser(email, password);
            if (user == null || !BCrypt.checkpw(password, user.getPassword())) {
                return unauthorized("Invalid email or password");
            }

            String token = authService.generateToken(email);
            ObjectNode response = Json.newObject();
            response.put("message", "Login successful");
            response.put("token", token);
            response.put("role", user.getRole().toString());
            response.put("username", user.getFirstName() + " " + user.getLastName());
            response.put("userId", user.getId());
            response.put("firstLogin", user.isFirstLogin());
            response.set("user", createEmployeeJson(user));
            return ok(response);
        } catch (Exception e) {
            return internalServerError("Error occurred during login: " + e.getMessage());
        }
    }

    public Result resetPassword() {
        JsonNode json = request().body().asJson();
        if (json == null) return badRequest("Invalid JSON data");

        try {
            String email = json.get("email").asText();
            String newPassword = json.get("newPassword").asText();

            Employee user = authService.findUserByEmail(email);
            if (user == null) return notFound("User not found");

            String hashedPassword = BCrypt.hashpw(newPassword, BCrypt.gensalt());
            user.setPassword(hashedPassword);
            user.setFirstLogin(false);
            authService.updateUser(user);

            ObjectNode response = Json.newObject();
            response.put("message", "Password reset successful");
            return ok(response);
        } catch (Exception e) {
            return internalServerError("Error occurred during password reset: " + e.getMessage());
        }
    }

    public Result home() {
        String authHeader = request().getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return unauthorized("Authorization header is missing or invalid");
        }

        try {
            String token = authHeader.substring(7);
            String email = authService.verifyToken(token);
            if (email == null) return unauthorized("Invalid or expired token");

            // Update the last activity timestamp in the token
            String updatedToken = authService.generateToken(email);

            Employee user = authService.findUserByEmail(email);
            if (user == null) return unauthorized("User not found");

            ObjectNode response = Json.newObject();
            response.put("message", "Welcome to the home page");
            response.put("token", updatedToken); // Return updated token with new activity timestamp
            response.set("user", createEmployeeJson(user));
            return ok(response);
        } catch (Exception e) {
            return internalServerError("Error occurred while processing request: " + e.getMessage());
        }
    }


    private ObjectNode createEmployeeJson(Employee user) {
        ObjectNode userJson = Json.newObject();
        userJson.put("firstName", user.getFirstName());
        userJson.put("lastName", user.getLastName());
        userJson.put("email", user.getEmail());
        userJson.put("role", user.getRole().toString());
        return userJson;
    }

    public Result testConnection() {
        return ok("Hii Kshitiz Upadhyay");
    }
}

