package models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.smartcoin.db.models.BaseModel;
import lombok.Data;

import javax.persistence.*;

@Entity
@Data
@Table(name = "leave_policy")
public class LeavePolicy extends BaseModel {
    public static final Finder<Long, LeavePolicy> find = new Finder<>(LeavePolicy.class);
    private String name;
    private int totalLeaves;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "office_id")
    @JsonIgnoreProperties
    private Office office;
}
