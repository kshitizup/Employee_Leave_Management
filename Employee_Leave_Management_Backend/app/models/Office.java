package models;

import com.avaje.ebean.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.smartcoin.db.models.BaseModel;
import lombok.Data;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import java.util.List;

@Entity
@Data
public class Office extends BaseModel {

    @NotBlank
    private String name;

    @NotBlank
    private String location;

    @OneToMany(mappedBy = "office")
    @JsonBackReference
    private List<Employee> employees;
}
