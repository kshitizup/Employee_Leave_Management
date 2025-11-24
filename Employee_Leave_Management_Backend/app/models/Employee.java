package models;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.smartcoin.db.models.BaseModel;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;

@Entity
@Data
@Table(name = "user")
public class Employee extends BaseModel {
    public static final Finder<Long, Employee> find = new Finder<>(Employee.class);
    @NotBlank
    private String firstName;

    @NotBlank
    private String lastName;

    private String email;

    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;

    private boolean firstLogin = true;

    @ManyToOne
   @JsonManagedReference
    private Office office;

    @ManyToOne
    @JsonManagedReference
    private Employee manager;

    public enum Role {
        ADMIN, MANAGER, EMPLOYEE
    }

//    public Long getId() {
//        return this.id;
//    }
}
