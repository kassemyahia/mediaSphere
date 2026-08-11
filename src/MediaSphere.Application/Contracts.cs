using MediaSphere.Domain;namespace MediaSphere.Application;
public record PagedResult<T>(IReadOnlyList<T> Items,int Page,int PageSize,int TotalItems){public int TotalPages=>(int)Math.Ceiling(TotalItems/(double)PageSize);public bool HasNextPage=>Page<TotalPages;public bool HasPreviousPage=>Page>1;}
public record MediaSummaryDto(Guid Id,string Title,MediaType MediaType,string PosterUrl,string? BackdropUrl,string Description,int? ReleaseYear,decimal Rating,int RatingCount,string[] Genres,LibraryStatus? Status=null,decimal? Progress=null,string? Metadata=null);
public record UserDto(Guid Id,string Username,string DisplayName,string Email,string AvatarUrl,string Role);
public record AuthResponse(string AccessToken,string RefreshToken,DateTime ExpiresAt,UserDto User);
public record RegisterRequest(string Username,string Email,string Password,string DisplayName,DateOnly? Birthdate);public record LoginRequest(string Email,string Password);public record RefreshRequest(string RefreshToken);
public record UpdateLibraryRequest(LibraryStatus Status,decimal? ProgressPercentage,decimal? HoursPlayed);public record UpdateRatingRequest(decimal Value);public record CreateReviewRequest(string Text);public record CreateListRequest(string Name,string Description,bool IsPublic);public record CreateSubmissionRequest(MediaType MediaType,string Title,string Description,string? PosterUrl,DateOnly? ReleaseDate,string? Provider,string? ExternalId);
public interface ICurrentUser { Guid Id {get;} bool IsAdmin {get;} }
public interface IPasswordService { string Hash(string password); bool Verify(string hash,string password); }
public interface ITokenService { Task<AuthResponse> IssueAsync(AppUser user,CancellationToken ct); Task<AuthResponse?> RefreshAsync(string token,CancellationToken ct); Task RevokeAsync(string token,CancellationToken ct); }
public interface IMediaProvider { string Name {get;} Task<IReadOnlyList<ProviderMedia>> SearchAsync(string query,MediaType type,CancellationToken ct); } public record ProviderMedia(string ExternalId,string Title,string Description,string? PosterUrl,DateOnly? ReleaseDate);
