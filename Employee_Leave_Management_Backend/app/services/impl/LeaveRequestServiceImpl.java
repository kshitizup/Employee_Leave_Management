package services.impl;

import com.avaje.ebean.Ebean;
import com.smartcoin.db.services.ModelServiceImpl;
import models.Employee;
import models.LeaveBalance;
import models.LeaveRequest;
import services.LeaveRequestService;

import java.time.LocalDate;
import java.util.List;

public class LeaveRequestServiceImpl extends ModelServiceImpl<Long, LeaveRequest> implements LeaveRequestService {
    @Override
    public List<LeaveRequest> getLeaveRequestsByEmployee(Long employeeId) {
        return Ebean.find(LeaveRequest.class)
                .where()
                .eq("employee.id", employeeId)
                .orderBy("fromDate desc")
                .findList();
    }

    @Override
    public LeaveRequest findById(Long id) {
        return LeaveRequest.find.byId(id);
    }
    @Override
    public List<LeaveRequest> getPendingRequestsForManager(Long managerId) {
        return LeaveRequest.find.query()
                .where()
                .eq("employee.manager.id", managerId)
                .eq("status", LeaveRequest.Status.PENDING)
                .findList();
    }

    @Override
    public List<LeaveRequest> getHandledRequestsByManager(Long managerId) {
        return LeaveRequest.find.query()
                .where()
                .eq("manager.id", managerId)
                .ne("status", LeaveRequest.Status.PENDING)
                .findList();
    }

    @Override
    public LeaveRequest approveOrRejectRequest(Long requestId, boolean approve, String comment, Long managerId) {
        LeaveRequest request = LeaveRequest.find.byId(requestId);
        if (request == null || request.getStatus() != LeaveRequest.Status.PENDING) return null;

        Employee manager = Employee.find.byId(managerId);
        if (approve) {
            int leaveDays = (int) (request.getToDate().toEpochDay() - request.getFromDate().toEpochDay()) + 1;

            LeaveBalance balance = LeaveBalance.find.query()
                    .where()
                    .eq("employee.id", request.getEmployee().getId())
                    .eq("leavePolicy.id", request.getLeavePolicy().getId())
                    .findUnique();

            if (balance == null || balance.getRemainingLeaves() < leaveDays) {
                return null; // Not enough leave balance
            }

            balance.setUsedLeaves(balance.getUsedLeaves() + leaveDays);
            balance.update();
            request.setStatus(LeaveRequest.Status.APPROVED);
        } else {
            request.setStatus(LeaveRequest.Status.REJECTED);
        }

        request.setManager(manager);
        request.setManagerComment(comment);
        request.setDecisionDate(LocalDate.now());
        request.update();

        return request;
    }
}

