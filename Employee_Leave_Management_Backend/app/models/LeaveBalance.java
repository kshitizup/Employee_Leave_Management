package models;

import com.smartcoin.db.models.BaseModel;
import com.avaje.ebean.Finder;
import lombok.Data;

import javax.persistence.*;

@Entity
@Data
public class LeaveBalance extends BaseModel {

    public static final Finder<Long, LeaveBalance> find = new Finder<>(LeaveBalance.class);

    @ManyToOne
    private Employee employee;

    @ManyToOne
    private LeavePolicy leavePolicy;

    private int totalLeaves;
    private int usedLeaves;

    @Transient
    public int getRemainingLeaves() {
        return totalLeaves - usedLeaves;
    }
}

