package models;

import com.smartcoin.db.models.BaseModel;
import lombok.Data;

import javax.persistence.*;
import java.time.LocalDate;

@Entity
@Data
public class LeaveRequest extends BaseModel {
    public static final Finder<Long, LeaveRequest> find = new Finder<>(LeaveRequest.class);

    @ManyToOne
    private Employee employee;

    @ManyToOne
    private LeavePolicy leavePolicy;

    private LocalDate fromDate;

    private LocalDate toDate;

    private String reason;

    @Enumerated(EnumType.STRING)
    private Status status = Status.PENDING;

    public enum Status {
        PENDING, APPROVED, REJECTED
    }

    @ManyToOne
    private Employee manager;

    private String managerComment;

    private LocalDate decisionDate;

}

