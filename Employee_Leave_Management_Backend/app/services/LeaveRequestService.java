package services;

import com.google.inject.ImplementedBy;
import com.smartcoin.db.services.ModelService;
import models.LeaveBalance;
import models.LeaveRequest;
import services.impl.LeaveRequestServiceImpl;

import java.util.List;

@ImplementedBy(LeaveRequestServiceImpl.class)
public interface LeaveRequestService extends ModelService<Long, LeaveRequest> {
    List<LeaveRequest> getLeaveRequestsByEmployee(Long employeeId);
    LeaveRequest findById(Long id);
    List<LeaveRequest> getPendingRequestsForManager(Long managerId);
    List<LeaveRequest> getHandledRequestsByManager(Long managerId);
    LeaveRequest approveOrRejectRequest(Long requestId, boolean approve, String comment, Long managerId);
}

